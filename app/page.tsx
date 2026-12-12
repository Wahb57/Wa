const services = [
  {
    number: "01",
    title: "مساعد وهب الذكي",
    description: "مساعد رقمي موحد — سيتم ربطه بخدمة الذكاء الاصطناعي الحالية بعد استكمال الحماية وحفظ المحادثات.",
    status: "قيد التجهيز",
  },
  {
    number: "02",
    title: "المجتمع",
    description: "مساحة للمجتمع والإعلانات والدعم والتواصل.",
    status: "قيد التطوير",
  },
  {
    number: "03",
    title: "لوحة التحكم",
    description: "إدارة الحسابات والأدوار والإعلانات وطلبات الدعم بصلاحيات واضحة.",
    status: "قيد التطوير",
  },
];

export default function Home() {
  return (
    <main>
      <nav className="nav container" aria-label="التنقل الرئيسي">
        <a className="brand" href="#" aria-label="وهب 57 الرئيسية">
          <span className="brand-mark">W</span>
          <span>WAHB <b>57</b></span>
        </a>
        <div className="nav-links">
          <a href="#services">الخدمات</a>
          <a href="/assistant">مساعد وهب</a>
          <a href="#about">عن المنصة</a>
          <a href="#status">حالة المشروع</a>
        </div>
        <a className="nav-cta" href="/login">تسجيل الدخول <span>←</span></a>
      </nav>

      <section className="hero container">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> منصة رقمية قيد البناء</div>
          <h1>كل ما تحتاجه،<br /><span>في مكان واحد.</span></h1>
          <p className="hero-text">
            وهب 57 منصة رقمية تجمع الخدمات الذكية وأدوات المجتمع والإدارة
            في تجربة واحدة، بسيطة وواضحة.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#services">استكشف الخدمات <span>←</span></a>
            <a className="button button-quiet" href="#about">تعرف علينا</a>
          </div>
          <div className="hero-note"><span className="note-dot" /> نبني الأساس أولاً، ثم نطلق الخدمات بثبات وأمان.</div>
        </div>

        <div className="hero-visual" aria-label="تصميم تجريدي لهوية وهب 57">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="visual-glow" />
          <div className="visual-card">
            <div className="visual-top"><span>WAHB 57</span><span className="visual-live">● ONLINE SOON</span></div>
            <div className="visual-symbol">W<span>57</span></div>
            <div className="visual-bottom"><span>ONE PLATFORM</span><span>EST. 2026</span></div>
          </div>
          <div className="floating-chip chip-top">ذكاء اصطناعي <span>✳</span></div>
          <div className="floating-chip chip-bottom"><span>◈</span> مجتمع متصل</div>
        </div>
      </section>

      <section className="stats container" id="status">
        <div><strong>12</strong><span>جدولاً في قاعدة البيانات الحالية</span></div>
        <div><strong>01</strong><span>خدمة ذكاء اصطناعي موجودة</span></div>
        <div><strong>∞</strong><span>مساحة للتطوير والتوسع</span></div>
      </section>

      <section className="services container" id="services">
        <div className="section-heading">
          <div><span className="section-kicker">WHAT WE BUILD</span><h2>خدمات تنمو معك</h2></div>
          <p>هذه واجهة تأسيسية. الخدمات المعروضة أدناه قيد التطوير وليست مفعّلة للمستخدمين بعد.</p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-number">{service.number}</div>
              <div className="service-icon">{service.number === "01" ? "✳" : service.number === "02" ? "◈" : "⌘"}</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <div className="service-status"><span />{service.status}</div>
            </article>
          ))}
        </div>
      </section>

      <section className="about container" id="about">
        <div className="about-mark">W57</div>
        <div>
          <span className="section-kicker">OUR PRINCIPLE</span>
          <h2>نبنيها صح،<br />خطوة بخطوة.</h2>
          <p>نحافظ على قاعدة البيانات الحالية ونطوّر فوقها. الأولوية للأمان، ووضوح الصلاحيات، وتجربة استخدام عربية من البداية.</p>
        </div>
      </section>

      <footer className="footer container">
        <a className="brand" href="#"><span className="brand-mark">W</span><span>WAHB <b>57</b></span></a>
        <span>© 2026 WAHB 57 — جميع الحقوق محفوظة</span>
        <span className="footer-state"><i /> مرحلة التأسيس</span>
      </footer>
    </main>
  );
}