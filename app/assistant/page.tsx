import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AssistantChat from "./chat";

export const dynamic = "force-dynamic";


type AssistantPageProps = {
  searchParams: Promise<{ conversation?: string }>;
};

export default async function AssistantPage({ searchParams }: AssistantPageProps) {
  const { conversation: requestedId } = await searchParams;
  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getUser();

  if (authError || !authData.user) redirect("/login");

  const { data: conversations } = await supabase
    .from("ai_conversations")
    .select("id,title,updated_at")
    .eq("user_id", authData.user.id)
    .eq("status", "active")
    .order("updated_at", { ascending: false })
    .limit(15);

  const selected = requestedId
    ? conversations?.find((item) => item.id === requestedId)
    : conversations?.[0];

  let initialMessages: Array<{ id: string; role: "user" | "assistant"; content: string }> = [];
  if (selected) {
    const { data } = await supabase
      .from("ai_messages")
      .select("id,role,content")
      .eq("conversation_id", selected.id)
      .eq("user_id", authData.user.id)
      .in("role", ["user", "assistant"])
      .order("created_at", { ascending: true });

    initialMessages = (data ?? []).map((item) => ({
      id: item.id,
      role: item.role as "user" | "assistant",
      content: item.content,
    }));
  }

  return (
    <main className="assistant-page">
      <header className="assistant-header">
        <Link className="brand" href="/">
          <span className="brand-mark">W</span>
          <span>WAHB <b>57</b></span>
        </Link>
        <div className="assistant-header-actions">
          <Link href="/assistant">محادثة جديدة</Link>
          <Link href="/dashboard">حسابي</Link>
        </div>
      </header>

      <div className="assistant-layout">
        <aside className="assistant-sidebar">
          <h2>محادثاتك</h2>
          <Link className="conversation-link new-conversation" href="/assistant">＋ محادثة جديدة</Link>
          {(conversations ?? []).map((item) => (
            <Link
              className={`conversation-link ${selected?.id === item.id ? "selected" : ""}`}
              href={`/assistant?conversation=${item.id}`}
              key={item.id}
            >
              {item.title}
            </Link>
          ))}
          {(!conversations || conversations.length === 0) && (
            <p className="sidebar-empty">لا توجد محادثات محفوظة حتى الآن.</p>
          )}
        </aside>

        <div className="assistant-main">
          <div className="assistant-titlebar">
            <div>
              <span className="section-kicker">WAHB AI</span>
              <h1>مساعد وهب الذكي</h1>
            </div>
            <span className="assistant-secure">محادثات خاصة بحسابك</span>
          </div>
          <AssistantChat
            conversationId={selected?.id ?? null}
            initialMessages={initialMessages}
          />
        </div>
      </div>
    </main>
  );
}
