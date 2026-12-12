import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "@/app/login/actions";

export const dynamic = "force-dynamic";


export default async function DashboardPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();

  if (error || !data.user) {
    redirect("/login");
  }

  return (
    <main className="auth-page">
      <section className="auth-card dashboard-card">
        <Link className="brand auth-brand" href="/">
          <span className="brand-mark">W</span>
          <span>WAHB <b>57</b></span>
        </Link>
        <span className="section-kicker">PRIVATE AREA</span>
        <h1 className="auth-title">لوحة حسابك</h1>
        <p className="auth-description">تم التحقق من جلسة تسجيل الدخول بنجاح.</p>
        <div className="account-detail">
          <span>البريد الإلكتروني</span>
          <strong dir="ltr">{data.user.email}</strong>
        </div>
        <form action={signOut}>
          <button className="secondary-auth-button" type="submit">تسجيل الخروج</button>
        </form>
        <Link className="auth-back" href="/">العودة إلى الرئيسية</Link>
      </section>
    </main>
  );
}
