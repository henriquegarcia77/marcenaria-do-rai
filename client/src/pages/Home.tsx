/**
 * Marcenaria do Rai — Landing Page
 * Design: Luxo Industrial Contemporâneo
 * Paleta: Preto profundo (#1A1208 equiv) + Dourado + Madeira + Creme
 * Tipografia: Cormorant Garamond (display) + DM Sans (body)
 */

import { useEffect, useRef, useState } from "react";

// ─── WhatsApp config ───────────────────────────────────────────────────────────
const WHATSAPP_NUMBER = "5514198752471"; // Número real do Rai
const WHATSAPP_MSG = encodeURIComponent(
  "Olá! Vi o site da Marcenaria do Rai e gostaria de solicitar um orçamento."
);
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MSG}`;

// ─── Image URLs ────────────────────────────────────────────────────────────────
const IMAGES = {
  heroPergolado:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663536591451/392EaiETiJdx7rVYoJ3W2o/hero-pergolado-dgUzwQf8HBddbUPXSVhht6.webp",
  heroDeck:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663536591451/392EaiETiJdx7rVYoJ3W2o/hero-deck-QdxdKYi7aHCicPfS8QC2ET.webp",
  heroCacamba:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663536591451/392EaiETiJdx7rVYoJ3W2o/hero-cacamba-aJSBwcZgx4JJKy5YZdhU7p.webp",
  textureWood:
    "https://d2xsxph8kpxj0f.cloudfront.net/310519663536591451/392EaiETiJdx7rVYoJ3W2o/texture-wood-fXyQGKjJ97yVdxwEdjqH3Q.webp",
};

// ─── Scroll animation hook ─────────────────────────────────────────────────────
function useScrollAnimation() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );
    const elements = document.querySelectorAll(".fade-up, .fade-in");
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

// ─── Counter animation hook ────────────────────────────────────────────────────
function useCounter(target: number, duration = 2000) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const start = Date.now();
          const tick = () => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return { count, ref };
}

// ─── Components ────────────────────────────────────────────────────────────────

function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Falar no WhatsApp"
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  );
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Serviços", href: "#servicos" },
    { label: "Trabalhos", href: "#galeria" },
    { label: "Diferenciais", href: "#diferenciais" },
    { label: "Contato", href: "#contato" },
  ];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled
          ? "rgba(18, 12, 8, 0.95)"
          : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(200, 134, 10, 0.2)" : "none",
      }}
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, oklch(0.72 0.14 75), oklch(0.55 0.12 75))",
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1A0E06" strokeWidth="2.5">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>
          <div>
            <div
              className="font-bold leading-none tracking-wider text-sm"
              style={{ fontFamily: "'DM Sans', sans-serif", color: "oklch(0.72 0.14 75)" }}
            >
              MARCENARIA
            </div>
            <div
              className="text-xs leading-none tracking-widest"
              style={{ color: "oklch(0.82 0.12 75)", fontFamily: "'DM Sans', sans-serif" }}
            >
              DO RAI
            </div>
          </div>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm tracking-widest uppercase transition-colors duration-300"
              style={{
                fontFamily: "'DM Sans', sans-serif",
                color: "oklch(0.75 0.01 80)",
                fontWeight: 500,
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "oklch(0.72 0.14 75)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "oklch(0.75 0.01 80)")
              }
            >
              {link.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 text-sm font-semibold tracking-wider uppercase transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, oklch(0.72 0.14 75), oklch(0.55 0.12 75))",
              color: "oklch(0.12 0.01 50)",
              fontFamily: "'DM Sans', sans-serif",
              borderRadius: "2px",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.opacity = "0.85")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.opacity = "1")
            }
          >
            Orçamento Grátis
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ color: "oklch(0.72 0.14 75)" }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {menuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden px-6 pb-6 flex flex-col gap-4"
          style={{ background: "rgba(18, 12, 8, 0.98)" }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm tracking-widest uppercase py-2 border-b"
              style={{
                color: "oklch(0.75 0.01 80)",
                borderColor: "oklch(0.25 0.02 50)",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-center py-3 text-sm font-semibold tracking-wider uppercase mt-2"
            style={{
              background: "linear-gradient(135deg, oklch(0.72 0.14 75), oklch(0.55 0.12 75))",
              color: "oklch(0.12 0.01 50)",
              borderRadius: "2px",
            }}
          >
            Orçamento Grátis
          </a>
        </div>
      )}
    </nav>
  );
}

function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const slides = [
    {
      image: IMAGES.heroPergolado,
      tag: "Pergolados",
      title: "Espaços que\ntransformam vidas",
      sub: "Pergolados artesanais que unem beleza, durabilidade e personalidade única para o seu lar.",
    },
    {
      image: IMAGES.heroDeck,
      tag: "Decks de Madeira",
      title: "Madeira que\nencanta ambientes",
      sub: "Decks premium que valorizam seu espaço e criam momentos inesquecíveis ao redor da piscina.",
    },
    {
      image: IMAGES.heroCacamba,
      tag: "Caçambas Artesanais",
      title: "Tradição que\nvive sobre rodas",
      sub: "Caçambas de madeira sob medida para pickups clássicas — um nicho que só o Rai domina.",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[activeSlide];

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image */}
      {slides.map((s, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-1000"
          style={{ opacity: i === activeSlide ? 1 : 0 }}
        >
          <img
            src={s.image}
            alt=""
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, rgba(10,6,2,0.92) 0%, rgba(10,6,2,0.7) 50%, rgba(10,6,2,0.3) 100%)",
            }}
          />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-32">
        <div className="max-w-2xl">
          {/* Tag */}
          <div
            className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 text-xs tracking-widest uppercase"
            style={{
              border: "1px solid oklch(0.72 0.14 75 / 0.5)",
              color: "oklch(0.72 0.14 75)",
              fontFamily: "'DM Sans', sans-serif",
              borderRadius: "2px",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ background: "oklch(0.72 0.14 75)" }}
            />
            {slide.tag}
          </div>

          {/* Title */}
          <h1
            className="text-5xl md:text-7xl font-bold leading-tight mb-6"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "oklch(0.97 0.015 80)",
              whiteSpace: "pre-line",
            }}
          >
            {slide.title}
          </h1>

          {/* Gold line */}
          <div
            className="w-24 h-0.5 mb-6"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.72 0.14 75), transparent)",
            }}
          />

          {/* Subtitle */}
          <p
            className="text-lg mb-10 leading-relaxed"
            style={{
              color: "oklch(0.80 0.01 80)",
              fontFamily: "'DM Sans', sans-serif",
              maxWidth: "480px",
            }}
          >
            {slide.sub}
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-semibold tracking-wider uppercase transition-all duration-300 hover:scale-105"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.72 0.14 75), oklch(0.55 0.12 75))",
                color: "oklch(0.12 0.01 50)",
                fontFamily: "'DM Sans', sans-serif",
                borderRadius: "2px",
              }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Solicitar Orçamento
            </a>
            <a
              href="#galeria"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold tracking-wider uppercase transition-all duration-300"
              style={{
                border: "1px solid oklch(0.72 0.14 75 / 0.5)",
                color: "oklch(0.82 0.12 75)",
                fontFamily: "'DM Sans', sans-serif",
                borderRadius: "2px",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "oklch(0.72 0.14 75)";
                e.currentTarget.style.background = "oklch(0.72 0.14 75 / 0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "oklch(0.72 0.14 75 / 0.5)";
                e.currentTarget.style.background = "transparent";
              }}
            >
              Ver Trabalhos
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveSlide(i)}
            className="transition-all duration-300"
            style={{
              width: i === activeSlide ? "2rem" : "0.5rem",
              height: "0.25rem",
              borderRadius: "2px",
              background:
                i === activeSlide
                  ? "oklch(0.72 0.14 75)"
                  : "oklch(0.72 0.14 75 / 0.3)",
            }}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 right-8 flex flex-col items-center gap-2 z-10">
        <div
          className="text-xs tracking-widest uppercase"
          style={{
            color: "oklch(0.72 0.14 75 / 0.6)",
            fontFamily: "'DM Sans', sans-serif",
            writingMode: "vertical-rl",
          }}
        >
          Role para baixo
        </div>
        <div
          className="w-px h-12"
          style={{
            background:
              "linear-gradient(to bottom, oklch(0.72 0.14 75 / 0.6), transparent)",
          }}
        />
      </div>
    </section>
  );
}

function StatsSection() {
  const c1 = useCounter(150);
  const c2 = useCounter(30);
  const c3 = useCounter(100);
  const c4 = useCounter(20);

  const stats = [
    { ref: c1.ref, count: c1.count, suffix: "+", label: "Projetos Entregues" },
    { ref: c2.ref, count: c2.count, suffix: " anos", label: "de Experiência" },
    { ref: c3.ref, count: c3.count, suffix: "%", label: "Clientes Satisfeitos" },
    { ref: c4.ref, count: c4.count, suffix: " cidades", label: "Atendidas" },
  ];

  return (
    <section
      className="py-16 relative"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.14 0.02 55), oklch(0.18 0.02 55))",
        borderTop: "1px solid oklch(0.72 0.14 75 / 0.2)",
        borderBottom: "1px solid oklch(0.72 0.14 75 / 0.2)",
      }}
    >
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div
              key={i}
              ref={stat.ref}
              className="text-center"
            >
              <div
                className="text-4xl md:text-5xl font-bold mb-2"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "oklch(0.72 0.14 75)",
                }}
              >
                {stat.count}
                {stat.suffix}
              </div>
              <div
                className="text-sm tracking-wider uppercase"
                style={{
                  color: "oklch(0.65 0.02 70)",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18M9 21V9" />
        </svg>
      ),
      title: "Decks de Madeira",
      description:
        "Decks premium em madeiras nobres como cumaru, ipê e teca. Perfeitos para áreas de piscina, jardins e varandas. Instalação impecável com acabamento de alto padrão.",
      features: ["Madeiras certificadas", "Tratamento anti-fungos", "Garantia de qualidade"],
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
      title: "Pergolados Personalizados",
      description:
        "Pergolados sob medida que transformam qualquer espaço externo. Do projeto à instalação, cada detalhe é pensado para harmonizar com a arquitetura da sua casa.",
      features: ["Projeto exclusivo", "Madeira de lei", "Instalação profissional"],
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="1" y="3" width="15" height="13" rx="1" />
          <path d="M16 8h4l3 3v5h-7V8z" />
          <circle cx="5.5" cy="18.5" r="2.5" />
          <circle cx="18.5" cy="18.5" r="2.5" />
        </svg>
      ),
      title: "Caçambas Artesanais",
      description:
        "Especialidade única: caçambas de madeira sob medida para pickups clássicas e modernas. Trabalho artesanal com acabamento em verniz náutico e ferragens especiais.",
      features: ["Sob medida", "Verniz náutico", "Ferragens especiais"],
    },
    {
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
        </svg>
      ),
      title: "Móveis Sob Medida",
      description:
        "Bancos, mesas, estantes e móveis personalizados em madeira maciça. Cada peça é única, criada para se encaixar perfeitamente no seu espaço e estilo de vida.",
      features: ["Design exclusivo", "Madeira maciça", "Acabamento premium"],
    },
  ];

  return (
    <section id="servicos" className="py-24 relative">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 fade-up">
          <div
            className="text-xs tracking-widest uppercase mb-4"
            style={{
              color: "oklch(0.72 0.14 75)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            O que fazemos
          </div>
          <h2
            className="text-4xl md:text-6xl font-bold mb-6"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "oklch(0.97 0.015 80)",
            }}
          >
            Nossos Serviços
          </h2>
          <div className="gold-line w-24 mx-auto mb-6" />
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{
              color: "oklch(0.65 0.02 70)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Cada projeto é tratado com dedicação artesanal e materiais de primeira qualidade.
            Atendemos Pompeia, Marília e toda a região com excelência.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <div
              key={i}
              className="fade-up group relative p-8 transition-all duration-500"
              style={{
                background: "oklch(0.16 0.01 50)",
                border: "1px solid oklch(0.25 0.02 50)",
                borderRadius: "4px",
                transitionDelay: `${i * 100}ms`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "oklch(0.72 0.14 75 / 0.4)";
                e.currentTarget.style.background = "oklch(0.18 0.015 52)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "oklch(0.25 0.02 50)";
                e.currentTarget.style.background = "oklch(0.16 0.01 50)";
              }}
            >
              {/* Gold accent top line */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, oklch(0.72 0.14 75), transparent)",
                }}
              />

              {/* Icon */}
              <div
                className="mb-6 w-14 h-14 flex items-center justify-center rounded-sm"
                style={{
                  background: "oklch(0.72 0.14 75 / 0.1)",
                  color: "oklch(0.72 0.14 75)",
                  border: "1px solid oklch(0.72 0.14 75 / 0.2)",
                }}
              >
                {service.icon}
              </div>

              {/* Content */}
              <h3
                className="text-2xl font-bold mb-3"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "oklch(0.97 0.015 80)",
                }}
              >
                {service.title}
              </h3>
              <p
                className="mb-6 leading-relaxed"
                style={{
                  color: "oklch(0.65 0.02 70)",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.9rem",
                }}
              >
                {service.description}
              </p>

              {/* Features */}
              <div className="flex flex-wrap gap-2 mb-6">
                {service.features.map((f, j) => (
                  <span
                    key={j}
                    className="px-3 py-1 text-xs tracking-wider"
                    style={{
                      background: "oklch(0.72 0.14 75 / 0.1)",
                      color: "oklch(0.82 0.12 75)",
                      border: "1px solid oklch(0.72 0.14 75 / 0.2)",
                      borderRadius: "2px",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    {f}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300"
                style={{
                  color: "oklch(0.72 0.14 75)",
                  fontFamily: "'DM Sans', sans-serif",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.gap = "12px")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.gap = "8px")
                }
              >
                Solicitar orçamento
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  const galleryItems = [
    {
      image: IMAGES.heroPergolado,
      title: "Pergolado Premium",
      category: "Pergolados",
      span: "col-span-2 row-span-2",
    },
    {
      image: IMAGES.heroDeck,
      title: "Deck de Piscina",
      category: "Decks",
      span: "col-span-1 row-span-1",
    },
    {
      image: IMAGES.heroCacamba,
      title: "Caçamba Artesanal",
      category: "Caçambas",
      span: "col-span-1 row-span-1",
    },
    {
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
      title: "Deck Residencial",
      category: "Decks",
      span: "col-span-1 row-span-1",
    },
    {
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80",
      title: "Pergolado Moderno",
      category: "Pergolados",
      span: "col-span-1 row-span-1",
    },
    {
      image: IMAGES.textureWood,
      title: "Acabamento Premium",
      category: "Detalhes",
      span: "col-span-1 row-span-1",
    },
  ];

  return (
    <section
      id="galeria"
      className="py-24 relative"
      style={{ background: "oklch(0.14 0.01 50)" }}
    >
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 fade-up">
          <div>
            <div
              className="text-xs tracking-widest uppercase mb-4"
              style={{
                color: "oklch(0.72 0.14 75)",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Portfólio
            </div>
            <h2
              className="text-4xl md:text-6xl font-bold"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: "oklch(0.97 0.015 80)",
              }}
            >
              Nossos Trabalhos
            </h2>
          </div>
          <a
            href="https://www.instagram.com/marceneirorai"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 md:mt-0 inline-flex items-center gap-2 text-sm font-semibold tracking-wider uppercase transition-all duration-300"
            style={{
              color: "oklch(0.72 0.14 75)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Ver mais no Instagram
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 auto-rows-[200px]">
          {galleryItems.map((item, i) => (
            <div
              key={i}
              className={`${item.span} relative overflow-hidden group fade-in`}
              style={{
                borderRadius: "4px",
                transitionDelay: `${i * 80}ms`,
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-4"
                style={{
                  background:
                    "linear-gradient(to top, rgba(10,6,2,0.9), transparent)",
                }}
              >
                <span
                  className="text-xs tracking-widest uppercase mb-1"
                  style={{
                    color: "oklch(0.72 0.14 75)",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  {item.category}
                </span>
                <span
                  className="text-lg font-bold"
                  style={{
                    fontFamily: "'Cormorant Garamond', serif",
                    color: "oklch(0.97 0.015 80)",
                  }}
                >
                  {item.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DifferentialsSection() {
  const differentials = [
    {
      number: "01",
      title: "Artesanato Autêntico",
      description:
        "Cada peça é trabalhada à mão com técnicas tradicionais de marcenaria. Não somos uma fábrica — somos artesãos que colocam alma em cada projeto.",
    },
    {
      number: "02",
      title: "Especialistas em Caçambas",
      description:
        "Somos referência regional em caçambas de madeira para pickups clássicas. Um nicho que exige precisão, conhecimento e paixão — e o Rai domina como ninguém.",
    },
    {
      number: "03",
      title: "Madeiras Selecionadas",
      description:
        "Trabalhamos apenas com madeiras de primeira qualidade, tratadas e certificadas. Durabilidade e beleza que resistem ao tempo e às intempéries.",
    },
    {
      number: "04",
      title: "Atendimento Personalizado",
      description:
        "Do primeiro contato à entrega final, você fala diretamente com o Rai. Sem intermediários, sem surpresas — só transparência e comprometimento.",
    },
    {
      number: "05",
      title: "Projetos Sob Medida",
      description:
        "Nenhum projeto é igual ao outro. Cada cliente recebe uma solução única, desenvolvida especialmente para suas necessidades e espaço.",
    },
    {
      number: "06",
      title: "Garantia de Satisfação",
      description:
        "Mais de 12 anos de experiência e centenas de clientes satisfeitos em Pompeia, Marília e região. Qualidade que você pode ver e tocar.",
    },
  ];

  return (
    <section
      id="diferenciais"
      className="py-24 relative overflow-hidden"
      style={{
        background: "oklch(0.12 0.01 50)",
      }}
    >
      {/* Background texture */}
      <div
        className="absolute right-0 top-0 w-1/2 h-full opacity-5"
        style={{
          backgroundImage: `url(${IMAGES.textureWood})`,
          backgroundSize: "cover",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-16 fade-up">
          <div
            className="text-xs tracking-widest uppercase mb-4"
            style={{
              color: "oklch(0.72 0.14 75)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Por que nos escolher
          </div>
          <h2
            className="text-4xl md:text-6xl font-bold mb-6"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "oklch(0.97 0.015 80)",
            }}
          >
            Nossos Diferenciais
          </h2>
          <div className="gold-line w-24 mx-auto" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {differentials.map((item, i) => (
            <div
              key={i}
              className="fade-up relative p-8 group"
              style={{
                background: "oklch(0.16 0.01 50)",
                border: "1px solid oklch(0.25 0.02 50)",
                borderRadius: "4px",
                transitionDelay: `${i * 80}ms`,
              }}
            >
              {/* Number */}
              <div
                className="text-6xl font-bold mb-4 leading-none"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "oklch(0.72 0.14 75 / 0.15)",
                }}
              >
                {item.number}
              </div>

              {/* Gold line */}
              <div
                className="w-12 h-0.5 mb-4"
                style={{
                  background: "oklch(0.72 0.14 75)",
                }}
              />

              {/* Title */}
              <h3
                className="text-xl font-bold mb-3"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "oklch(0.97 0.015 80)",
                }}
              >
                {item.title}
              </h3>

              {/* Description */}
              <p
                className="leading-relaxed"
                style={{
                  color: "oklch(0.65 0.02 70)",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.875rem",
                }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      name: "Carlos Eduardo",
      location: "Pompeia, SP",
      text: "O Rai fez o deck da minha piscina e ficou simplesmente incrível. Qualidade de madeira impecável, prazo cumprido e preço justo. Recomendo demais!",
      rating: 5,
    },
    {
      name: "Família Rodrigues",
      location: "Marília, SP",
      text: "Contratamos o pergolado para nossa área gourmet. O resultado superou todas as expectativas. Trabalho artesanal de verdade, dá pra ver o cuidado em cada detalhe.",
      rating: 5,
    },
    {
      name: "Marcos Antônio",
      location: "Pompeia, SP",
      text: "Tenho uma F-100 e queria uma caçamba de madeira digna do carro. O Rai entendeu exatamente o que eu queria e entregou algo ainda melhor. Obra de arte!",
      rating: 5,
    },
  ];

  return (
    <section
      className="py-24 relative"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.14 0.02 55), oklch(0.18 0.02 55))",
        borderTop: "1px solid oklch(0.72 0.14 75 / 0.15)",
      }}
    >
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 fade-up">
          <div
            className="text-xs tracking-widest uppercase mb-4"
            style={{
              color: "oklch(0.72 0.14 75)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Depoimentos
          </div>
          <h2
            className="text-4xl md:text-6xl font-bold"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "oklch(0.97 0.015 80)",
            }}
          >
            O que dizem nossos clientes
          </h2>
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="fade-up p-8 relative"
              style={{
                background: "oklch(0.16 0.01 50)",
                border: "1px solid oklch(0.25 0.02 50)",
                borderRadius: "4px",
                transitionDelay: `${i * 100}ms`,
              }}
            >
              {/* Quote mark */}
              <div
                className="text-6xl font-bold leading-none mb-4"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "oklch(0.72 0.14 75 / 0.3)",
                  lineHeight: 0.8,
                }}
              >
                "
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <svg
                    key={j}
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="oklch(0.72 0.14 75)"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              {/* Text */}
              <p
                className="mb-6 leading-relaxed italic"
                style={{
                  color: "oklch(0.75 0.01 80)",
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.05rem",
                }}
              >
                {t.text}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                  style={{
                    background: "oklch(0.72 0.14 75 / 0.2)",
                    color: "oklch(0.72 0.14 75)",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  {t.name[0]}
                </div>
                <div>
                  <div
                    className="font-semibold text-sm"
                    style={{
                      color: "oklch(0.90 0.01 80)",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    {t.name}
                  </div>
                  <div
                    className="text-xs"
                    style={{
                      color: "oklch(0.55 0.02 70)",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    {t.location}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section
      className="relative py-32 overflow-hidden"
      style={{ background: "oklch(0.12 0.01 50)" }}
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.heroPergolado}
          alt=""
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, rgba(10,6,2,0.95) 0%, rgba(10,6,2,0.85) 100%)",
          }}
        />
      </div>

      {/* Gold border top */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, oklch(0.72 0.14 75), transparent)",
        }}
      />

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="max-w-3xl mx-auto fade-up">
          <div
            className="text-xs tracking-widest uppercase mb-6"
            style={{
              color: "oklch(0.72 0.14 75)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Pronto para transformar seu espaço?
          </div>
          <h2
            className="text-4xl md:text-6xl font-bold mb-6"
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: "oklch(0.97 0.015 80)",
            }}
          >
            Seu projeto começa com uma conversa
          </h2>
          <div className="gold-line w-24 mx-auto mb-6" />
          <p
            className="text-lg mb-10"
            style={{
              color: "oklch(0.75 0.01 80)",
              fontFamily: "'DM Sans', sans-serif",
            }}
          >
            Entre em contato agora e receba um orçamento gratuito e personalizado.
            Atendemos Pompeia, Marília e toda a região.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-10 py-5 text-base font-semibold tracking-wider uppercase transition-all duration-300 hover:scale-105"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.72 0.14 75), oklch(0.55 0.12 75))",
                color: "oklch(0.12 0.01 50)",
                fontFamily: "'DM Sans', sans-serif",
                borderRadius: "2px",
                boxShadow: "0 8px 32px oklch(0.72 0.14 75 / 0.3)",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Falar no WhatsApp Agora
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap justify-center gap-8 mt-12">
            {[
              { icon: "✓", text: "Orçamento Gratuito" },
              { icon: "✓", text: "Sem Compromisso" },
              { icon: "✓", text: "Resposta Rápida" },
            ].map((badge, i) => (
              <div
                key={i}
                className="flex items-center gap-2 text-sm"
                style={{
                  color: "oklch(0.65 0.02 70)",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                <span style={{ color: "oklch(0.72 0.14 75)" }}>{badge.icon}</span>
                {badge.text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section
      id="contato"
      className="py-24"
      style={{ background: "oklch(0.14 0.01 50)" }}
    >
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div className="fade-up">
            <div
              className="text-xs tracking-widest uppercase mb-4"
              style={{
                color: "oklch(0.72 0.14 75)",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Fale Conosco
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold mb-6"
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: "oklch(0.97 0.015 80)",
              }}
            >
              Vamos criar algo incrível juntos
            </h2>
            <div
              className="w-16 h-0.5 mb-8"
              style={{ background: "oklch(0.72 0.14 75)" }}
            />
            <p
              className="mb-8 leading-relaxed"
              style={{
                color: "oklch(0.65 0.02 70)",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              Seja um deck, pergolado, caçamba ou móvel sob medida — estamos prontos
              para transformar sua ideia em realidade. Entre em contato e receba seu
              orçamento personalizado.
            </p>

            {/* Contact info */}
            <div className="space-y-4">
              {[
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  ),
                  label: "Localização",
                  value: "Pompeia, São Paulo — Atendemos Marília e região",
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                    </svg>
                  ),
                  label: "WhatsApp",
                  value: "Clique para conversar →",
                  href: WHATSAPP_URL,
                },
                {
                  icon: (
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  ),
                  label: "Instagram",
                  value: "@marceneirorai",
                  href: "https://instagram.com/marceneirorai",
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 flex items-center justify-center flex-shrink-0 rounded-sm"
                    style={{
                      background: "oklch(0.72 0.14 75 / 0.1)",
                      color: "oklch(0.72 0.14 75)",
                      border: "1px solid oklch(0.72 0.14 75 / 0.2)",
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <div
                      className="text-xs tracking-wider uppercase mb-1"
                      style={{
                        color: "oklch(0.55 0.02 70)",
                        fontFamily: "'DM Sans', sans-serif",
                      }}
                    >
                      {item.label}
                    </div>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors duration-300"
                        style={{
                          color: "oklch(0.82 0.12 75)",
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "0.9rem",
                        }}
                      >
                        {item.value}
                      </a>
                    ) : (
                      <span
                        style={{
                          color: "oklch(0.80 0.01 80)",
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "0.9rem",
                        }}
                      >
                        {item.value}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — CTA card */}
          <div
            className="fade-up p-10"
            style={{
              background: "oklch(0.16 0.01 50)",
              border: "1px solid oklch(0.72 0.14 75 / 0.3)",
              borderRadius: "4px",
            }}
          >
            <div
              className="text-center mb-8"
            >
              <div
                className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                style={{ background: "#25D366" }}
              >
                <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </div>
              <h3
                className="text-2xl font-bold mb-2"
                style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  color: "oklch(0.97 0.015 80)",
                }}
              >
                Solicite seu Orçamento
              </h3>
              <p
                className="text-sm"
                style={{
                  color: "oklch(0.65 0.02 70)",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                Resposta rápida e orçamento gratuito
              </p>
            </div>

            <div className="space-y-3 mb-8">
              {[
                "Atendimento personalizado direto com o Rai",
                "Orçamento detalhado sem surpresas",
                "Projetos entregues no prazo combinado",
                "Garantia de qualidade em todos os serviços",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div
                    className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: "oklch(0.72 0.14 75 / 0.15)" }}
                  >
                    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="oklch(0.72 0.14 75)" strokeWidth="3">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span
                    className="text-sm"
                    style={{
                      color: "oklch(0.75 0.01 80)",
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-3 py-4 text-base font-semibold tracking-wider uppercase transition-all duration-300 hover:scale-105"
              style={{
                background: "#25D366",
                color: "white",
                fontFamily: "'DM Sans', sans-serif",
                borderRadius: "4px",
                boxShadow: "0 4px 20px rgba(37, 211, 102, 0.3)",
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chamar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer
      className="py-12 relative"
      style={{
        background: "oklch(0.10 0.01 50)",
        borderTop: "1px solid oklch(0.72 0.14 75 / 0.15)",
      }}
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.72 0.14 75), oklch(0.55 0.12 75))",
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1A0E06" strokeWidth="2.5">
                <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
                <polyline points="9 22 9 12 15 12 15 22" />
              </svg>
            </div>
            <div>
              <div
                className="font-bold text-sm tracking-wider"
                style={{
                  color: "oklch(0.72 0.14 75)",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                MARCENARIA DO RAI
              </div>
              <div
                className="text-xs"
                style={{
                  color: "oklch(0.55 0.02 70)",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                Pompeia, SP
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="flex gap-6">
            {["Serviços", "Galeria", "Diferenciais", "Contato"].map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-xs tracking-wider uppercase transition-colors duration-300"
                style={{
                  color: "oklch(0.55 0.02 70)",
                  fontFamily: "'DM Sans', sans-serif",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "oklch(0.72 0.14 75)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "oklch(0.55 0.02 70)")
                }
              >
                {link}
              </a>
            ))}
          </div>

          {/* Social */}
          <a
            href="https://www.instagram.com/marceneirorai"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-xs tracking-wider transition-colors duration-300"
            style={{
              color: "oklch(0.55 0.02 70)",
              fontFamily: "'DM Sans', sans-serif",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = "oklch(0.72 0.14 75)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "oklch(0.55 0.02 70)")
            }
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
            @marceneirorai
          </a>
        </div>

        <div
          className="mt-8 pt-8 text-center text-xs"
          style={{
            borderTop: "1px solid oklch(0.20 0.01 50)",
            color: "oklch(0.40 0.01 70)",
            fontFamily: "'DM Sans', sans-serif",
          }}
        >
          © 2026 Marcenaria do Rai
        </div>
      </div>
    </footer>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function Home() {
  useScrollAnimation();

  return (
    <div className="min-h-screen" style={{ background: "oklch(0.12 0.01 50)" }}>
      <WhatsAppFloat />
      <Navbar />
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <GallerySection />
      <DifferentialsSection />
      <TestimonialsSection />
      <CTASection />
      <ContactSection />
      <Footer />
    </div>
  );
}
