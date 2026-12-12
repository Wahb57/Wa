import { createClient } from '@/lib/supabase/server'

const modules = [
  { number: '01', title: 'مساعد WAHB AI', description: 'مساعد ذكي موحد — سيتم ربطه بمزود النموذج بعد إعداد مفاتيح الخدمة.', status: 'قيد البناء' },
  { number: '02', title: 'لوحة التحكم', description: 'إدارة المستخدمين والصلاحيات والإعلانات وطلبات الدعم.', status: 'المرحلة الأولى' },
  { number: '03', title: 'مجتمع Discord', description: 'ربط الحسابات ومزامنة بيانات المجتمع عبر تكامل آمن.', status: 'مخطط' },
  { number: '04', title: 'مركز الدعم', description: 'متابعة التذاكر والرسائل والإشعارات من مكان واحد.', status: 'قاعدة البيانات جاهزة' },
]

export default async function Home() {
  let databaseReady = false
  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) {
    try {
      const supabase = await createClient()
      const { error } = await supabase.auth.getClaims()
      databaseReady = !error
    } catch {
      databaseReady = false
    }
  }

  return (
    <main className="shell">
      <nav className="topbar"><a className="brand" href="#home"><span className="brand-mark">W</span><span>WAHB<span className="brand-muted">-57</span></span></a><span className="topbar-label">منصة رقمية موحدة</span><a className="top-link" href="#modules">استكشف المنصة <span aria-hidden="true">↙</span></a></nav>
      <section className="hero" id="home">
        <div className="hero-copy"><div className="eyebrow"><span className="pulse" /> الإصدار التأسيسي · 0.1.0</div><h1>كل خدماتك،<br /><span>في مكان واحد.</span></h1><p className="lead">نبني WAHB-57 لتكون منصة رقمية متكاملة تجمع الذكاء الاصطناعي، إدارة الخدمات، وتجربة المجتمع في واجهة واحدة واضحة وآمنة.</p><a className="primary-button" href="#modules">اكتشف مكونات المنصة <span aria-hidden="true">←</span></a></div>
        <div className="hero-panel"><div className="panel-head"><span>حالة المنصة</span><span className="panel-dot" /></div><div className="orbit"><div className="orbit-ring ring-one" /><div className="orbit-ring ring-two" /><div className="orbit-core">W<span>57</span></div><span className="orbit-node node-one">AI</span><span className="orbit-node node-two">DB</span><span className="orbit-node node-three">WEB</span></div><div className="panel-foot"><span>قاعدة البيانات المعتمدة</span><strong>qxahjosedcyhvtorotrw</strong></div><div className="connection"><span className={databaseReady ? 'status-indicator online' : 'status-indicator'} />{databaseReady ? 'تم التحقق من جلسة Supabase' : 'بانتظار إعداد مفاتيح الاتصال أو تسجيل الدخول'}</div></div>
      </section>
      <section className="modules" id="modules"><div className="section-heading"><div><div className="eyebrow">منظومة واحدة، إمكانيات متعددة</div><h2>مكونات WAHB-57</h2></div><span className="section-count">04 / MODULES</span></div><div className="module-grid">{modules.map((module) => <article className="module-card" key={module.number}><div className="card-top"><span className="card-number">{module.number}</span><span className="card-arrow">↗</span></div><h3>{module.title}</h3><p>{module.description}</p><div className="card-status"><span />{module.status}</div></article>)}</div></section>
      <footer className="footer"><span>© {new Date().getFullYear()} WAHB-57</span><span>نبني بهدوء، ونطوّر بثبات.</span><span>SA · AR</span></footer>
    </main>
  )
}
