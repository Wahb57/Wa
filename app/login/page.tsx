import Link from "next/link";
import { signIn } from "./actions";

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

const messages: Record<string, string> = {
  missing: "أدخل البريد الإلكتروني وكلمة المرور.",
  credentials: "تعذر تسجيل الدخول. تحقق من البيانات وحاول مرة أخرى.",
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { error } = await searchParams;

  return (
    <main className="auth-page">
      <section className="auth-card">
        <Link className="brand auth-brand" href="/">
          <span className="brand-mark">W</span>
          <span>WAHB <b>57</b></span>
        </Link>
        <span className="section-kicker">MEMBER ACCESS</span>
        <h1 className="auth-title">تسجيل الدخول</h1>
        <p className="auth-description">ادخل إلى حسابك في منصة وهب 57.</p>

        {error && messages[error] && (
          <p className="auth-error" role="alert">{messages[error]}</p>
        )}

        <form className="auth-form" action={signIn}>
          <label htmlFor="email">البريد الإلكتروني</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
          <label htmlFor="password">كلمة المرور</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required />
          <button type="submit">دخول إلى الحساب</button>
        </form>

        <p className="auth-footnote">
          لم يتم تفعيل إنشاء الحسابات بعد. تواصل مع إدارة المنصة للحصول على حساب.
        </p>
        <Link className="auth-back" href="/">العودة إلى الرئيسية</Link>
      </section>
    </main>
  );
}
