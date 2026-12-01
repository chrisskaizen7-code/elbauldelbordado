import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type CSSProperties } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import { FacebookIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { HeroVideo } from "@/components/HeroVideo";
import { Reveal } from "@/components/Reveal";
import { site, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

import galeria1 from "@/assets/galeria-1.jpg";
import galeria2 from "@/assets/galeria-2.jpg";
import galeria3 from "@/assets/galeria-3.jpg";
import galeria4 from "@/assets/galeria-4.jpg";
import galeria5 from "@/assets/galeria-5.jpg";
import galeria6 from "@/assets/galeria-6.jpg";
import heroPoster from "@/assets/hero-poster.jpg";
import prendasImg from "@/assets/prendas-editorial.jpg";
import heroFilm from "@/assets/bordado-estampado-loop.mp4.asset.json";
import bautizoImg from "@/assets/producto-bautizo.jpg";
import conjuntoImg from "@/assets/producto-conjunto-dama.jpg";
import guayaberaImg from "@/assets/producto-guayabera.jpg";
import tallerBordadoImg from "@/assets/taller-bordado.jpg";
import tallerEstampadoImg from "@/assets/taller-estampado.jpg";


const TITLE = "El Baúl Del Bordado — Bordados de Cartago en Popayán";
const DESCRIPTION =
  "Bordados auténticos de Cartago en Popayán: faldones de bautizo, guayaberas y conjuntos bordados para vestir a toda la familia en sus momentos especiales.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const navLinks = [
  { href: "#nosotros", label: "Quiénes somos" },
  { href: "#oficio", label: "El oficio" },
  { href: "#productos", label: "Productos" },
  { href: "#galeria", label: "Galería" },
  { href: "#testimonios", label: "Testimonios" },
  { href: "#visitanos", label: "Visítanos" },
];

const products = [
  {
    name: "Vestido o faldón de bautizo",
    audience: "Para bebé o niña",
    description:
      "Tela suave y bordado fino hecho a mano, pensado para ese día que la familia va a recordar siempre.",
    price: "$145.000 COP",
    priceNote: "Precio sugerido",
    image: bautizoImg,
    alt: "Faldón de bautizo blanco con bordado a mano",
    message: "Hola, me interesa el vestido o faldón de bautizo. ¿Me cuentan más?",
  },
  {
    name: "Guayabera bordada",
    audience: "Para caballero o niño",
    description:
      "Fresca, elegante y con alforzas bien hechas. Ideal para grados, matrimonios y celebraciones en familia.",
    price: "$110.000 COP",
    priceNote: "Precio sugerido",
    image: guayaberaImg,
    alt: "Guayabera blanca bordada en un gancho de madera",
    message: "Hola, me interesa la guayabera bordada. ¿Qué tallas tienen?",
  },
  {
    name: "Conjunto de pantalón y blusa bordada",
    audience: "Para dama",
    description:
      "Un conjunto cómodo y con mucha presencia, con flores bordadas que lo hacen único. Te asesoramos en talla y color.",
    price: "Consultar",
    priceNote: "Te damos el precio por WhatsApp",
    image: conjuntoImg,
    alt: "Conjunto de pantalón y blusa con flores bordadas",
    message: "Hola, quisiera consultar el precio del conjunto de pantalón y blusa bordada.",
  },
];

const gallery = [
  { src: galeria1, alt: "Detalle de bordado y calado sobre lino blanco", span: "col-span-2 row-span-2" },
  { src: galeria2, alt: "Manos bordando lino en un tambor de madera", span: "" },
  { src: galeria3, alt: "Guayaberas bordadas dobladas en una repisa", span: "row-span-2" },
  { src: galeria4, alt: "Gorrito y zapaticos de bautizo bordados", span: "" },
  { src: galeria5, alt: "Cuello de blusa con flores bordadas a mano", span: "col-span-2" },
  { src: galeria6, alt: "Hilos, tijeras y tambor de bordar dentro de un baúl", span: "col-span-2" },
];

const testimonials = [
  {
    quote:
      "El faldón de bautizo de mi hija quedó precioso. Me asesoraron con mucha paciencia y llegó tal como lo soñaba.",
    name: "Mariana G.",
    detail: "Mamá, bautizo en Popayán",
  },
  {
    quote:
      "Compré guayaberas para mi esposo y mi hijo para el grado. La tela es fresca y el bordado se nota que es de verdad.",
    name: "Luz Dary M.",
    detail: "Compra para grado",
  },
  {
    quote:
      "Me gusta que uno habla directamente con quien vende. Me mandaron fotos, resolvieron mis dudas y todo fue muy cumplido.",
    name: "Carlos A.",
    detail: "Cliente por WhatsApp",
  },
];

const values = [
  { title: "Bordado auténtico", text: "Prendas traídas de Cartago, la cuna del bordado." },
  { title: "Hecho con cariño", text: "Revisamos cada detalle antes de entregarte." },
  { title: "Trato cercano", text: "Te atendemos de tú a tú, sin afanes." },
];

const whatsappButton =
  "inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 text-base font-semibold text-accent-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 sm:w-auto sm:text-lg";

const outlineButton =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary px-6 text-sm font-semibold text-primary transition-colors duration-300 hover:bg-primary hover:text-primary-foreground";

const workshop = [
  {
    image: tallerBordadoImg,
    alt: "Manos bordando un faldón de lino blanco en un tambor de madera",
    title: "Bordado a mano",
    text: "Puntada por puntada, sobre lino y con tambor de madera.",
    className: "",
  },
  {
    image: tallerEstampadoImg,
    alt: "Manos estampando lino con un sello de madera tallada y tinta azul",
    title: "Estampado sobre lino",
    text: "Sellos tallados en madera y tinta azul, uno a la vez.",
    className: "md:mt-24",
  },
];

function Eyebrow({
  children,
  index,
  className,
}: {
  children: string;
  index?: string;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-gold-ink",
        className,
      )}
    >
      {index ? <span className="font-display text-base italic tracking-normal">{index}</span> : null}
      <span aria-hidden="true" className="h-px w-10 bg-current opacity-60" />
      {children}
    </p>
  );
}

function useScrolled(offset = 24) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);
  return scrolled;
}

const delay = (ms: number) => ({ "--reveal-delay": `${ms}ms` }) as CSSProperties;

function Index() {
  const year = new Date().getFullYear();
  const scrolled = useScrolled();

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-gold focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-accent-foreground"
      >
        Saltar al contenido
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500",
          scrolled
            ? "border-border/70 bg-background/92 text-primary backdrop-blur-md"
            : "border-transparent bg-transparent text-primary-foreground",
        )}
      >
        <div className="gutter mx-auto grid max-w-[90rem] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3 lg:flex lg:justify-between">
          <a href="#inicio" className="min-w-0 truncate font-display text-2xl font-semibold">
            {site.name}
          </a>
          <nav aria-label="Secciones" className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium underline decoration-transparent decoration-1 underline-offset-8 transition-colors duration-300 hover:decoration-current"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-current px-4 text-sm font-semibold transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-accent-foreground"
          >
            <WhatsAppIcon className="size-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </header>

      <main id="contenido">
        {/* 1. Hero: full-screen film */}
        <section
          id="inicio"
          className="relative isolate flex min-h-dvh flex-col justify-end overflow-hidden bg-primary text-primary-foreground"
        >
          <HeroVideo src={heroFilm.url} poster={heroPoster} />
          <div aria-hidden="true" className="hero-tint absolute inset-0 -z-10" />
          <div aria-hidden="true" className="hero-scrim absolute inset-0 -z-10" />

          <div className="hero-drift gutter mx-auto w-full max-w-[90rem] pb-24 pt-28 sm:pb-20">
            <p
              className="rise-in flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-gold-soft"
            >
              <span aria-hidden="true" className="h-px w-10 bg-gold-soft" />
              Popayán · Bordados de Cartago
            </p>
            <h1 className="rise-in text-display mt-6 max-w-[14ch] font-semibold" style={delay(120)}>
              Bordados de Cartago que visten <em className="text-gold-soft">historia.</em>
            </h1>
            <div className="mt-8 grid gap-8 border-t border-primary-foreground/30 pt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
              <p className="rise-in text-lede max-w-xl text-primary-foreground" style={delay(240)}>
                {site.promise}
              </p>
              <div
                className="rise-in flex flex-col items-stretch gap-4 sm:flex-row sm:items-center"
                style={delay(360)}
              >
                <a
                  href={whatsappLink("Hola, quisiera conocer los bordados de El Baúl Del Bordado.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={whatsappButton}
                >
                  <WhatsAppIcon className="size-6" />
                  Escríbenos por WhatsApp
                </a>
                <a
                  href="#productos"
                  className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-6 text-base font-semibold text-primary-foreground underline decoration-gold-soft decoration-2 underline-offset-8 transition-colors duration-300 hover:text-gold-soft"
                >
                  Ver productos
                  <ArrowDown aria-hidden="true" className="size-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Quiénes somos */}
        <section id="nosotros" className="section-y gutter mx-auto max-w-[90rem]">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-7">
              <Eyebrow index="01">Quiénes somos</Eyebrow>
              <h2 className="text-headline mt-6 font-semibold text-primary">
                Un baúl lleno de tradición, abierto para tu familia.
              </h2>
            </Reveal>
            <Reveal delay={120} className="text-lede space-y-5 text-foreground/90 lg:col-span-5 lg:pt-12">
              <p>
                El Baúl Del Bordado nació del cariño por las cosas bien hechas. Viajamos hasta
                Cartago, donde las bordadoras llevan generaciones dándole vida al lino con aguja e
                hilo, y traemos a Popayán las prendas que más nos enamoran.
              </p>
              <p>
                Escogemos cada pieza una por una, como si fuera para alguien de la casa: el faldón
                del bautizo, la guayabera del grado, la blusa para esa celebración especial. Aquí no
                vas a encontrar afán ni vitrinas frías; vas a encontrar a alguien que te escucha y
                te ayuda a elegir.
              </p>
            </Reveal>
          </div>

          <Reveal variant="mask" className="mt-14 overflow-hidden rounded-md lg:mt-20">
            <img
              src={prendasImg}
              alt="Guayabera, faldón de bautizo y blusa bordada colgados junto a un baúl antiguo"
              width={1536}
              height={1024}
              loading="lazy"
              className="aspect-[4/3] w-full object-cover sm:aspect-[16/9] lg:aspect-[21/9]"
            />
          </Reveal>

          <ul className="mt-10 grid gap-8 sm:grid-cols-3 lg:mt-14">
            {values.map((value, index) => (
              <li key={value.title}>
                <Reveal delay={index * 120} className="border-t border-gold pt-5">
                  <h3 className="text-3xl font-semibold text-primary">{value.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-foreground/85">{value.text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        {/* El oficio */}
        <section id="oficio" className="bg-primary text-primary-foreground">
          <div className="section-y gutter mx-auto grid max-w-[90rem] gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <Eyebrow index="02" className="text-gold-soft">
                El oficio
              </Eyebrow>
              <h2 className="text-headline mt-6 font-semibold">Aguja, hilo y paciencia.</h2>
              <p className="text-lede mt-6 text-primary-foreground/90">
                Detrás de cada prenda hay horas de trabajo a mano. Por eso las escogemos con calma
                y te las entregamos como nos gustaría recibirlas.
              </p>
            </Reveal>
            <div className="grid gap-8 sm:grid-cols-2 lg:col-span-8 lg:gap-10">
              {workshop.map((item, index) => (
                <figure key={item.title} className={item.className}>
                  <Reveal variant="mask" delay={index * 150} className="overflow-hidden rounded-md">
                    <img
                      src={item.image}
                      alt={item.alt}
                      width={1152}
                      height={1440}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover"
                    />
                  </Reveal>
                  <figcaption className="mt-4 border-t border-gold-soft/50 pt-4">
                    <p className="font-display text-2xl font-semibold text-gold-soft">
                      {item.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-primary-foreground/85">
                      {item.text}
                    </p>
                    <p className="mt-2 text-xs uppercase tracking-[0.16em] text-primary-foreground/75">
                      Imagen ilustrativa
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Productos */}
        <section id="productos" className="section-y gutter mx-auto max-w-[90rem]">
          <Reveal className="max-w-3xl">
            <Eyebrow index="03">Productos estrella</Eyebrow>
            <h2 className="text-headline mt-6 font-semibold text-primary">
              Prendas para los días que se guardan en el corazón.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-3 lg:gap-x-12">
            {products.map((product, index) => (
              <Reveal
                key={product.name}
                delay={index * 120}
                className={cn("h-full", index === 1 && "md:pt-16")}
              >
                <article className="group flex h-full flex-col">
                  <div className="overflow-hidden rounded-md">
                    <img
                      src={product.image}
                      alt={product.alt}
                      width={720}
                      height={900}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col pt-6">
                    <p className="flex items-baseline gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-gold-ink">
                      <span className="font-display text-xl italic tracking-normal">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {product.audience}
                    </p>
                    <h3 className="mt-3 text-3xl font-semibold leading-tight text-primary lg:text-4xl">
                      {product.name}
                    </h3>
                    <p className="mt-3 flex-1 text-base leading-relaxed text-foreground/85">
                      {product.description}
                    </p>
                    <div className="mt-6 border-t border-gold pt-5">
                      <p className="font-display text-3xl font-semibold lining-nums text-primary">
                        {product.price}
                      </p>
                      <p className="text-xs text-muted-foreground">{product.priceNote}</p>
                    </div>
                    <a
                      href={whatsappLink(product.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(outlineButton, "mt-5")}
                    >
                      <WhatsAppIcon className="size-4" />
                      Preguntar por esta prenda
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 4. Galería */}
        <section id="galeria" className="bg-secondary">
          <div className="section-y gutter mx-auto max-w-[90rem]">
            <Reveal className="max-w-3xl">
              <Eyebrow index="04">Galería</Eyebrow>
              <h2 className="text-headline mt-6 font-semibold text-primary">
                El detalle se ve de cerca.
              </h2>
            </Reveal>
            <ul className="mt-12 grid auto-rows-[clamp(9rem,42vw,15rem)] grid-cols-2 gap-3 sm:gap-5 md:auto-rows-[clamp(11rem,19vw,19rem)] md:grid-cols-4">
              {gallery.map((photo, index) => (
                <li key={photo.src} className={photo.span}>
                  <Reveal
                    variant="mask"
                    delay={(index % 3) * 100}
                    className="group h-full overflow-hidden rounded-md"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      width={900}
                      height={900}
                      loading="lazy"
                      className="size-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                    />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5. Testimonios */}
        <section id="testimonios" className="section-y gutter mx-auto max-w-[90rem]">
          <Reveal className="max-w-3xl">
            <Eyebrow index="05">Testimonios</Eyebrow>
            <h2 className="text-headline mt-6 font-semibold text-primary">
              Lo que dicen las familias.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-10 md:grid-cols-3 lg:gap-14">
            {testimonials.map((item, index) => (
              <Reveal key={item.name} delay={index * 120} className="h-full">
                <figure className="flex h-full flex-col border-t border-primary pt-6">
                  <span className="self-start rounded-full border border-gold-ink px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-gold-ink">
                    Ejemplo
                  </span>
                  <blockquote className="mt-6 flex-1 font-display text-2xl leading-snug text-primary lg:text-3xl">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-6 text-sm">
                    <span className="font-semibold text-foreground">{item.name}</span>
                    <span className="block text-muted-foreground">{item.detail}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 6. Ubicación, horario y redes */}
        <section id="visitanos" className="bg-secondary">
          <div className="section-y gutter mx-auto max-w-[90rem]">
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <Reveal className="lg:col-span-5">
                <Eyebrow index="06">Visítanos</Eyebrow>
                <h2 className="text-headline mt-6 font-semibold text-primary">
                  Estamos en Popayán, cerquita de ti.
                </h2>
                <p className="text-lede mt-6 text-foreground/90">
                  ¿Tienes una fecha especial cerca? Cuéntanos y te ayudamos a escoger.
                </p>
                <a
                  href={whatsappLink("Hola, tengo una fecha especial y quisiera asesoría.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(whatsappButton, "mt-8")}
                >
                  <WhatsAppIcon className="size-6" />
                  Escríbenos por WhatsApp
                </a>
              </Reveal>
              <Reveal delay={120} className="lg:col-span-7">
                <dl className="border-t border-primary">
                  <div className="grid gap-2 border-b border-primary/25 py-7 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-8">
                    <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-ink sm:pt-2">
                      Ubicación
                    </dt>
                    <dd>
                      <p className="font-display text-3xl font-semibold text-primary">{site.city}</p>
                      <p className="mt-1 text-base leading-relaxed text-foreground/85">
                        {site.addressNote}
                      </p>
                    </dd>
                  </div>
                  <div className="grid gap-2 border-b border-primary/25 py-7 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-8">
                    <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-ink sm:pt-2">
                      Horario
                    </dt>
                    <dd>
                      <p className="font-display text-3xl font-semibold lining-nums text-primary">
                        {site.hours}
                      </p>
                      <p className="mt-1 text-base leading-relaxed text-foreground/85">
                        Domingos y festivos, escríbenos y cuadramos.
                      </p>
                    </dd>
                  </div>
                  <div className="grid gap-2 border-b border-primary/25 py-7 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-8">
                    <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-ink sm:pt-2">
                      Redes sociales
                    </dt>
                    <dd>
                      <p className="text-base leading-relaxed text-foreground/85">
                        Mira las prendas nuevas y los pedidos que vamos entregando.
                      </p>
                      <a
                        href={site.facebookUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(outlineButton, "mt-4")}
                      >
                        <FacebookIcon className="size-4" />
                        Síguenos en Facebook
                        <ArrowUpRight aria-hidden="true" className="size-4" />
                      </a>
                    </dd>
                  </div>
                </dl>
              </Reveal>
            </div>
          </div>
        </section>
      </main>

      {/* 7. Footer */}
      <footer className="bg-primary text-primary-foreground">
        <div className="gutter mx-auto max-w-[90rem] pb-10 pt-16 lg:pt-24">
          <p className="text-display font-display font-semibold">{site.name}</p>
          <div className="mt-10 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6 border-t border-primary-foreground/30 pt-8">
            <div className="min-w-0">
              <p className="font-display text-2xl italic text-gold-soft">{site.slogan}</p>
              <p className="mt-2 text-sm text-primary-foreground/80">
                © {year} {site.name} · Popayán, Colombia
              </p>
            </div>
            <a
              href={site.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook de El Baúl Del Bordado"
              className="inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-gold-soft/70 text-gold-soft transition-colors duration-300 hover:bg-gold-soft hover:text-primary"
            >
              <FacebookIcon className="size-5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
