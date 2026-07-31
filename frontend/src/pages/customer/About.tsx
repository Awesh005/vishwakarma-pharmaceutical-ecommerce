import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, Award, BadgeCheck, Beaker, BookOpen, Factory,
  Globe2, HeartHandshake, Leaf, MapPin, Pill, Shield,
  Sparkles, Target, Truck, Users, Zap,
} from 'lucide-react';
import { PageIntro } from '../../components/common/PageIntro';

/* ── Animated counter hook ── */
const useCounter = (end: number, duration = 2000) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            setCount(Math.floor(p * end));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [end, duration]);

  return { count, ref };
};

/* ── Fade-in on scroll hook ── */
const useFadeIn = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return { ref, style: { opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(28px)', transition: 'opacity 0.7s ease, transform 0.7s ease' } as React.CSSProperties };
};

/* ── Data ── */
const stats = [
  { value: 46, suffix: '+', label: 'Products in catalogue' },
  { value: 6, suffix: '', label: 'Medicine families' },
  { value: 15, suffix: '+', label: 'Years of expertise' },
  { value: 500, suffix: '+', label: 'Trusted practitioners' },
];

const values = [
  { icon: Shield, title: 'Purity First', desc: 'Every formulation is prepared with pharmaceutical-grade ingredients, following strict electro homoeopathic traditions.' },
  { icon: HeartHandshake, title: 'Patient Trust', desc: 'We build long-term relationships with doctors, distributors, retailers, and direct customers across India.' },
  { icon: Leaf, title: 'Natural Science', desc: 'Rooted in Count Cesare Mattei\'s electro homoeopathic principles—harnessing plant-based spagiric preparations.' },
  { icon: Target, title: 'Accessible Care', desc: 'Affordable pricing and nationwide delivery ensure quality medicines reach every corner of the country.' },
  { icon: Zap, title: 'Modern Systems', desc: 'Digital storefront with real-time inventory, prescription management, and streamlined order tracking.' },
  { icon: Globe2, title: 'Growing Reach', desc: 'From Jharkhand to all of India—with import and export capabilities expanding our footprint.' },
];

const timeline = [
  { year: 'Foundation', text: 'Vishwakarma Pharmaceutical established in Bishrampur, Palamau, Jharkhand with a vision to bring quality electro homoeopathic medicines to underserved communities.' },
  { year: 'Growth', text: 'Expanded the product catalogue to six medicine families—spagiric, dilution, compound, patient medicines, special medicines, and tonics.' },
  { year: 'Distribution', text: 'Built a robust distribution network spanning multiple states, partnering with clinics, retailers, and healthcare practitioners.' },
  { year: 'Digital', text: 'Launched the digital storefront—bringing the full catalogue online with prescription management, order tracking, and admin workflows.' },
];

const certifications = [
  { icon: BadgeCheck, label: 'GMP Compliant' },
  { icon: Award, label: 'ISO Certified' },
  { icon: BookOpen, label: 'Pharmacopoeia Standards' },
  { icon: Beaker, label: 'Lab Tested' },
];

/* ── Component ── */
export const About = () => {
  const s0 = useCounter(stats[0].value);
  const s1 = useCounter(stats[1].value);
  const s2 = useCounter(stats[2].value);
  const s3 = useCounter(stats[3].value);
  const counters = [s0, s1, s2, s3];

  const fadeStory = useFadeIn();
  const fadeValues = useFadeIn();
  const fadeTimeline = useFadeIn();
  const fadeCerts = useFadeIn();
  const fadeCta = useFadeIn();

  return (
    <div className="page-shell pb-6">
      {/* ── Hero ── */}
      <PageIntro
        eyebrow="About Us"
        title="Rooted in tradition. Built for modern care."
        description="Vishwakarma Pharmaceutical and Company Pvt. Ltd. manufactures, supplies, and distributes electro homoeopathic medicines from Bishrampur, Jharkhand—serving practitioners and patients across India."
      />

      {/* ── Stats Bar ── */}
      <section className="section-wrap mt-6 md:mt-8">
        <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              ref={counters[i].ref}
              className="story-card group relative overflow-hidden p-4 md:p-6 text-center transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_28px_70px_rgba(23,54,43,0.16)]"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent-soft)]/30 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <p className="display-font relative text-3xl md:text-5xl font-black text-[var(--brand)]">
                {counters[i].count}{s.suffix}
              </p>
              <p className="relative mt-2 text-xs md:text-sm font-semibold text-[var(--text-muted)]">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Our Story ── */}
      <section className="section-wrap mt-10 md:mt-14" ref={fadeStory.ref} style={fadeStory.style}>
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Text */}
          <div className="story-card p-6 md:p-8">
            <div className="pill w-fit mb-4 bg-white/70 text-[var(--brand-strong)]">
              <Factory size={14} /> Our Story
            </div>
            <h2 className="display-font text-2xl md:text-4xl font-bold text-[var(--text)]">
              From a small town pharmacy to a trusted national supplier.
            </h2>
            <div className="mt-5 space-y-4 text-sm leading-7 md:text-base md:leading-8 text-[var(--text-muted)]">
              <p>
                Vishwakarma Pharmaceutical and Company Pvt. Ltd. was founded with a singular mission—to make authentic electro homoeopathic medicines accessible to practitioners and patients who deserve affordable, quality care.
              </p>
              <p>
                Operating from Bishrampur, Palamau, Jharkhand, we cover manufacturing, supply, distribution, import, and export of medicines rooted in Count Cesare Mattei's pioneering electro homoeopathic system.
              </p>
              <p>
                Our product range spans spagiric preparations, dilutions, compound formulations, patient medicines, special medicines, and health tonics—each prepared with meticulous attention to traditional methods and modern quality standards.
              </p>
            </div>
          </div>

          {/* Visual card */}
          <div className="rounded-[28px] bg-[var(--surface-dark)] p-6 md:p-8 text-white shadow-[0_28px_70px_rgba(16,35,28,0.24)] flex flex-col justify-between">
            <div>
              <p className="text-xs md:text-sm font-bold uppercase tracking-[0.28em] text-white/50">Our Identity</p>
              <h3 className="display-font mt-3 text-xl md:text-3xl font-bold">
                More than a pharmacy—a healthcare partner.
              </h3>
              <p className="mt-4 text-sm leading-7 text-white/70">
                We don't just sell medicines. We build lasting relationships with the doctors, distributors, and retailers who trust our formulations to improve lives every day.
              </p>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="metric-card">
                <div className="flex items-center gap-2 text-white/60">
                  <MapPin size={14} />
                  <span className="text-xs font-bold uppercase tracking-wider">HQ</span>
                </div>
                <p className="mt-2 text-sm font-semibold">Bishrampur, Jharkhand</p>
              </div>
              <div className="metric-card">
                <div className="flex items-center gap-2 text-white/60">
                  <Truck size={14} />
                  <span className="text-xs font-bold uppercase tracking-wider">Delivery</span>
                </div>
                <p className="mt-2 text-sm font-semibold">Pan-India Shipping</p>
              </div>
              <div className="metric-card">
                <div className="flex items-center gap-2 text-white/60">
                  <Pill size={14} />
                  <span className="text-xs font-bold uppercase tracking-wider">Speciality</span>
                </div>
                <p className="mt-2 text-sm font-semibold">Electro Homoeopathy</p>
              </div>
              <div className="metric-card">
                <div className="flex items-center gap-2 text-white/60">
                  <Users size={14} />
                  <span className="text-xs font-bold uppercase tracking-wider">Clients</span>
                </div>
                <p className="mt-2 text-sm font-semibold">Doctors & Retailers</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Core Values ── */}
      <section className="section-wrap mt-10 md:mt-14" ref={fadeValues.ref} style={fadeValues.style}>
        <div className="mb-6 md:mb-8">
          <p className="text-[10px] md:text-sm font-bold uppercase tracking-[0.28em] text-[var(--text-muted)]">Core Values</p>
          <h2 className="display-font mt-1 md:mt-2 text-2xl md:text-4xl lg:text-5xl font-bold text-[var(--text)]">
            Principles that guide every formulation.
          </h2>
        </div>
        <div className="grid gap-4 md:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {values.map(({ icon: Icon, title, desc }, i) => (
            <article
              key={title}
              className="story-card group relative overflow-hidden p-5 md:p-6 transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_28px_70px_rgba(23,54,43,0.16)]"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="absolute top-0 right-0 w-24 h-24 rounded-bl-[60px] bg-gradient-to-bl from-[var(--accent-soft)]/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--brand-strong)] transition-transform duration-300 group-hover:scale-110">
                <Icon size={22} />
              </div>
              <h3 className="display-font relative mt-4 text-xl md:text-2xl font-bold text-[var(--text)]">{title}</h3>
              <p className="relative mt-2 text-xs md:text-sm leading-6 md:leading-7 text-[var(--text-muted)]">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── Journey Timeline ── */}
      <section className="section-wrap mt-10 md:mt-14" ref={fadeTimeline.ref} style={fadeTimeline.style}>
        <div className="story-card overflow-hidden p-5 md:p-8">
          <div className="mb-6">
            <p className="text-[10px] md:text-sm font-bold uppercase tracking-[0.28em] text-[var(--text-muted)]">Our Journey</p>
            <h2 className="display-font mt-1 md:mt-2 text-2xl md:text-4xl font-bold text-[var(--text)]">
              Milestones that shaped who we are.
            </h2>
          </div>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[15px] md:left-[19px] top-2 bottom-2 w-[2px] bg-gradient-to-b from-[var(--brand)] via-[var(--accent)] to-[var(--brand)]/20 rounded-full" />

            <div className="space-y-6 md:space-y-8">
              {timeline.map((item, i) => (
                <div key={item.year} className="relative flex gap-4 md:gap-6">
                  <div className="relative z-10 flex h-8 w-8 md:h-10 md:w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--brand)] to-[var(--brand-strong)] text-white shadow-[0_8px_24px_rgba(31,107,82,0.3)]">
                    <Sparkles size={14} />
                  </div>
                  <div className="pb-1">
                    <p className="text-xs md:text-sm font-bold uppercase tracking-[0.18em] text-[var(--brand)]">{item.year}</p>
                    <p className="mt-1 text-sm md:text-base leading-6 md:leading-7 text-[var(--text-muted)]">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Certifications ── */}
      <section className="section-wrap mt-10 md:mt-14" ref={fadeCerts.ref} style={fadeCerts.style}>
        <div className="hero-grid grain-overlay overflow-hidden rounded-[24px] md:rounded-[36px] bg-gradient-to-br from-[rgba(255,250,241,0.94)] via-[rgba(244,236,221,0.96)] to-[rgba(214,232,223,0.88)] px-5 py-6 md:px-10 md:py-10 shadow-[0_28px_80px_rgba(38,58,46,0.12)]">
          <div className="text-center mb-6 md:mb-8">
            <p className="text-[10px] md:text-sm font-bold uppercase tracking-[0.28em] text-[var(--text-muted)]">Quality Assurance</p>
            <h2 className="display-font mt-1 md:mt-2 text-2xl md:text-4xl font-bold text-[var(--text)]">
              Standards you can trust.
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-4">
            {certifications.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="group flex flex-col items-center gap-3 rounded-[20px] md:rounded-[28px] border border-[var(--line)] bg-white/70 p-5 md:p-6 text-center backdrop-blur-sm transition-all duration-300 hover:bg-white hover:shadow-[0_18px_48px_rgba(32,47,39,0.1)] hover:scale-[1.04]"
              >
                <div className="flex h-14 w-14 md:h-16 md:w-16 items-center justify-center rounded-full bg-gradient-to-br from-[var(--brand)] to-[var(--brand-strong)] text-white shadow-[0_12px_32px_rgba(31,107,82,0.25)] transition-transform duration-300 group-hover:scale-110">
                  <Icon size={24} />
                </div>
                <p className="text-xs md:text-sm font-bold text-[var(--text)]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="section-wrap mt-10 md:mt-14" ref={fadeCta.ref} style={fadeCta.style}>
        <div className="rounded-[24px] md:rounded-[36px] bg-[var(--surface-dark)] p-6 md:p-10 text-center text-white shadow-[0_28px_70px_rgba(16,35,28,0.24)]">
          <div className="mx-auto max-w-2xl">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm">
              <Leaf size={26} className="text-green-300" />
            </div>
            <h2 className="display-font text-2xl md:text-4xl font-bold">
              Ready to explore our catalogue?
            </h2>
            <p className="mt-3 text-sm md:text-base leading-7 text-white/70">
              Browse our complete range of electro homoeopathic medicines—spagiric, dilutions, compounds, tonics, and more.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/products" className="button-primary">
                Browse Products <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="button-secondary !bg-white/10 !text-white !border-white/20 hover:!bg-white/20">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
