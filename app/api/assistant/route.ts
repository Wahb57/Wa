import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const runtime = "nodejs";

type AssistantPayload = {
  message?: unknown;
  conversationId?: unknown;
};

export async function POST(request: Request) {
  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();

  if (authError || !authData.user) {
    return NextResponse.json({ error: "يلزم تسجيل الدخول أولاً." }, { status: 401 });
  }

  let payload: AssistantPayload;
  try {
    payload = (await request.json()) as AssistantPayload;
  } catch {
    return NextResponse.json({ error: "صيغة الطلب غير صحيحة." }, { status: 400 });
  }

  if (typeof payload.message !== "string" || !payload.message.trim()) {
    return NextResponse.json({ error: "اكتب رسالتك أولاً." }, { status: 400 });
  }

  const message = payload.message.trim();
  if (message.length > 12000) {
    return NextResponse.json({ error: "الرسالة طويلة جداً. الحد 12 ألف حرف." }, { status: 413 });
  }

  let conversationId: string;

  if (typeof payload.conversationId === "string" && payload.conversationId) {
    const { data: conversation, error } = await supabase
      .from("ai_conversations")
      .select("id")
      .eq("id", payload.conversationId)
      .eq("user_id", authData.user.id)
      .eq("status", "active")
      .maybeSingle();

    if (error || !conversation) {
      return NextResponse.json({ error: "المحادثة غير موجودة أو لا تملك صلاحية الوصول إليها." }, { status: 404 });
    }
    conversationId = conversation.id;
  } else {
    const title = message.slice(0, 70);
    const { data: conversation, error } = await supabase
      .from("ai_conversations")
      .insert({ user_id: authData.user.id, title })
      .select("id")
      .single();

    if (error || !conversation) {
      return NextResponse.json({ error: "تعذر إنشاء المحادثة." }, { status: 500 });
    }
    conversationId = conversation.id;
  }

  const { data: previousMessages } = await supabase
    .from("ai_messages")
    .select("role,content")
    .eq("conversation_id", conversationId)
    .eq("user_id", authData.user.id)
    .in("role", ["user", "assistant"])
    .order("created_at", { ascending: false })
    .limit(19);

  const context = [
    ...(previousMessages ?? []).reverse().map((item) => ({
      role: item.role as "user" | "assistant",
      content: item.content,
    })),
    { role: "user" as const, content: message },
  ];

  const { error: userMessageError } = await supabase.from("ai_messages").insert({
    conversation_id: conversationId,
    user_id: authData.user.id,
    role: "user",
    content: message,
  });

  if (userMessageError) {
    return NextResponse.json({ error: "تعذر حفظ رسالتك." }, { status: 500 });
  }

  const { data: assistantResult, error: assistantError } = await supabase.functions.invoke("wahb-ai", {
    body: { message, messages: context },
  });

  if (assistantError || !assistantResult?.ok || typeof assistantResult?.text !== "string") {
    return NextResponse.json(
      { error: assistantResult?.error || assistantError?.message || "تعذر الحصول على رد من المساعد.", conversationId },
      { status: 502 }
    );
  }

  const answer = assistantResult.text as string;
  const model = typeof assistantResult.model === "string" ? assistantResult.model : null;

  const { error: assistantMessageError } = await supabase.from("ai_messages").insert({
    conversation_id: conversationId,
    user_id: authData.user.id,
    role: "assistant",
    content: answer,
    model,
  });

  if (assistantMessageError) {
    return NextResponse.json(
      { error: "وصل الرد لكن تعذر حفظه في سجل المحادثة.", conversationId, text: answer },
      { status: 500 }
    );
  }

  await supabase
    .from("ai_conversations")
    .update({ model, updated_at: new Date().toISOString() })
    .eq("id", conversationId)
    .eq("user_id", authData.user.id);

  return NextResponse.json({ ok: true, conversationId, text: answer, model });
}
