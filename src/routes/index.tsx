import { createFileRoute } from "@tanstack/react-router";
import type * as React from "react";
import { Clock, MapPin, Quote } from "lucide-react";

import { FacebookIcon, WhatsAppIcon } from "@/components/BrandIcons";
import { Reveal } from "@/components/Reveal";
import { site, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/utils";

import galeria1 from "@/assets/galeria-1.jpg";
import galeria2 from "@/assets/galeria-2.jpg";
import galeria3 from "@/assets/galeria-3.jpg";
import galeria4 from "@/assets/galeria-4.jpg";
import galeria5 from "@/assets/galeria-5.jpg";
import galeria6 from "@/assets/galeria-6.jpg";
import heroImg from "@/assets/hero.jpg";
import bautizoImg from "@/assets/producto-bautizo.jpg";
import conjuntoImg from "@/assets/producto-conjunto-dama.jpg";
import guayaberaImg from "@/assets/producto-guayabera.jpg";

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
  { src: galeria1, alt: "Detalle de bordado y calado sobre lino blanco" },
  { src: galeria2, alt: "Manos bordando lino en un tambor de madera" },
  { src: galeria3, alt: "Guayaberas bordadas dobladas en una repisa" },
  { src: galeria4, alt: "Gorrito y zapaticos de bautizo bordados" },
  { src: galeria5, alt: "Cuello de blusa con flores bordadas a mano" },
  { src: galeria6, alt: "Hilos, tijeras y tambor de bordar dentro de un baúl" },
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
  "inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 text-base font-semibold text-accent-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto sm:text-lg";

function Eyebrow({ children, className }: { children: string; className?: string }) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-gold",
        className,
      )}
    >
      <span aria-hidden="true" className="h-px w-8 bg-gold" />
      {children}
    </p>
  );
}

function Index() {
  const year = new Date().getFullYear();

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3 lg:flex lg:justify-between">
          <a
            href="#inicio"
            className="min-w-0 truncate font-display text-2xl font-semibold text-primary"
          >
            {site.name}
          </a>
          <nav aria-label="Secciones" className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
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
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-gold px-4 text-sm font-semibold text-primary transition-colors hover:bg-gold hover:text-accent-foreground"
          >
            <WhatsAppIcon className="size-4" />
            <span>WhatsApp</span>
          </a>
        </div>
      </header>

      <main>
        {/* 1. Hero */}
        <section id="inicio" className="relative">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-28 lg:pt-20">
            <div>
              <Eyebrow className="rise-in">Popayán · Bordados de Cartago</Eyebrow>
              <h1
                className="rise-in mt-6 text-5xl font-semibold leading-[1.02] text-primary sm:text-6xl lg:text-7xl"
                style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
              >
                Bordados de Cartago que visten <em className="text-gold">historia.</em>
              </h1>
              <p
                className="rise-in mt-6 max-w-xl text-lg leading-relaxed text-foreground/85"
                style={{ "--reveal-delay": "240ms" } as React.CSSProperties}
              >
                {site.promise}
              </p>
              <div
                className="rise-in mt-9 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center"
                style={{ "--reveal-delay": "360ms" } as React.CSSProperties}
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
                  className="inline-flex min-h-14 items-center justify-center rounded-full px-6 text-base font-semibold text-primary underline decoration-gold decoration-2 underline-offset-8 transition-colors hover:text-gold"
                >
                  Ver productos
                </a>
              </div>
            </div>

            <div
              className="rise-in relative mx-auto w-full max-w-md lg:max-w-none"
              style={{ "--reveal-delay": "200ms" } as React.CSSProperties}
            >
              <div className="stitch overflow-hidden rounded-t-full rounded-b-md shadow-soft">
                <img
                  src={heroImg}
                  alt="Baúl antiguo de madera con prendas de lino bordadas a mano"
                  width={1600}
                  height={900}
                  fetchPriority="high"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <p className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary-foreground shadow-soft">
                Bordado real, hecho a mano
              </p>
            </div>
          </div>
        </section>

        {/* 2. Quiénes somos */}
        <section id="nosotros" className="bg-primary text-primary-foreground">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-28">
            <Reveal>
              <Eyebrow className="text-gold-soft [&>span]:bg-gold-soft">Quiénes somos</Eyebrow>
              <h2 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">
                Un baúl lleno de tradición, abierto para tu familia.
              </h2>
            </Reveal>
            <Reveal delay={120} className="space-y-5 text-base leading-relaxed text-primary-foreground/85 sm:text-lg">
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
              <ul className="grid gap-5 pt-4 sm:grid-cols-3">
                {values.map((value) => (
                  <li key={value.title} className="border-t border-gold-soft/50 pt-4">
                    <h3 className="text-2xl font-semibold text-gold-soft">{value.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-primary-foreground/80">
                      {value.text}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* 3. Productos */}
        <section id="productos" className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
          <Reveal className="max-w-2xl">
            <Eyebrow>Productos estrella</Eyebrow>
            <h2 className="mt-5 text-4xl font-semibold leading-tight text-primary sm:text-5xl">
              Prendas para los días que se guardan en el corazón.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {products.map((product, index) => (
              <Reveal key={product.name} delay={index * 120} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-md border border-border bg-card shadow-soft">
                  <div className="overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.alt}
                      width={720}
                      height={900}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                      {product.audience}
                    </p>
                    <h3 className="mt-2 text-3xl font-semibold leading-tight text-primary">
                      {product.name}
                    </h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground/80">
                      {product.description}
                    </p>
                    <div className="mt-6 border-t border-dashed border-gold/60 pt-5">
                      <p className="font-display text-3xl font-semibold lining-nums text-primary">
                        {product.price}
                      </p>
                      <p className="text-xs text-muted-foreground">{product.priceNote}</p>
                    </div>
                    <a
                      href={whatsappLink(product.message)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary px-5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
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
          <div className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
            <Reveal className="max-w-2xl">
              <Eyebrow>Galería</Eyebrow>
              <h2 className="mt-5 text-4xl font-semibold leading-tight text-primary sm:text-5xl">
                El detalle se ve de cerca.
              </h2>
            </Reveal>
            <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3">
              {gallery.map((photo, index) => (
                <li key={photo.src}>
                  <Reveal delay={(index % 3) * 100}>
                    <div className="group overflow-hidden rounded-md">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={900}
                        height={900}
                        loading="lazy"
                        className="aspect-square w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5. Testimonios */}
        <section id="testimonios" className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
          <Reveal className="max-w-2xl">
            <Eyebrow>Testimonios</Eyebrow>
            <h2 className="mt-5 text-4xl font-semibold leading-tight text-primary sm:text-5xl">
              Lo que dicen las familias.
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((item, index) => (
              <Reveal key={item.name} delay={index * 120} className="h-full">
                <figure className="relative flex h-full flex-col rounded-md border border-border bg-card p-7">
                  <span className="absolute right-5 top-5 rounded-full border border-gold px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-gold">
                    Ejemplo
                  </span>
                  <Quote aria-hidden="true" className="size-7 text-gold" />
                  <blockquote className="mt-4 flex-1 font-display text-2xl leading-snug text-primary">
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
          <div className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
            <Reveal className="max-w-2xl">
              <Eyebrow>Visítanos</Eyebrow>
              <h2 className="mt-5 text-4xl font-semibold leading-tight text-primary sm:text-5xl">
                Estamos en Popayán, cerquita de ti.
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <Reveal className="h-full">
                <div className="h-full rounded-md border border-border bg-card p-7">
                  <MapPin aria-hidden="true" className="size-7 text-gold" />
                  <h3 className="mt-4 text-3xl font-semibold text-primary">Ubicación</h3>
                  <p className="mt-2 font-semibold text-foreground">{site.city}</p>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/80">
                    {site.addressNote}
                  </p>
                </div>
              </Reveal>
              <Reveal delay={120} className="h-full">
                <div className="h-full rounded-md border border-border bg-card p-7">
                  <Clock aria-hidden="true" className="size-7 text-gold" />
                  <h3 className="mt-4 text-3xl font-semibold text-primary">Horario</h3>
                  <p className="mt-2 font-semibold text-foreground">{site.hours}</p>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/80">
                    Domingos y festivos, escríbenos y cuadramos.
                  </p>
                </div>
              </Reveal>
              <Reveal delay={240} className="h-full">
                <div className="flex h-full flex-col rounded-md border border-border bg-card p-7">
                  <FacebookIcon className="size-7 text-gold" />
                  <h3 className="mt-4 text-3xl font-semibold text-primary">Redes sociales</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground/80">
                    Mira las prendas nuevas y los pedidos que vamos entregando.
                  </p>
                  <a
                    href={site.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-primary px-5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                  >
                    <FacebookIcon className="size-4" />
                    Síguenos en Facebook
                  </a>
                </div>
              </Reveal>
            </div>
            <Reveal className="mt-12 flex flex-col items-center gap-5 text-center">
              <p className="max-w-xl font-display text-3xl leading-snug text-primary">
                ¿Tienes una fecha especial cerca? Cuéntanos y te ayudamos a escoger.
              </p>
              <a
                href={whatsappLink("Hola, tengo una fecha especial y quisiera asesoría.")}
                target="_blank"
                rel="noopener noreferrer"
                className={whatsappButton}
              >
                <WhatsAppIcon className="size-6" />
                Escríbenos por WhatsApp
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      {/* 7. Footer */}
      <footer className="bg-primary text-primary-foreground">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-5 py-12 text-center">
          <p className="font-display text-3xl font-semibold">{site.name}</p>
          <p className="font-display text-xl italic text-gold-soft">{site.slogan}</p>
          <a
            href={site.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook de El Baúl Del Bordado"
            className="inline-flex size-12 items-center justify-center rounded-full border border-gold-soft/60 text-gold-soft transition-colors hover:bg-gold-soft hover:text-primary"
          >
            <FacebookIcon className="size-5" />
          </a>
          <p className="text-sm text-primary-foreground/70">
            © {year} {site.name} · Popayán, Colombia
          </p>
        </div>
      </footer>
    </div>
  );
}
