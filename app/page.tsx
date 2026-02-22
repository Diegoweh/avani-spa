"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Transition, Variants } from "framer-motion";
import Navbar from "./components/Navbar";

const WHATSAPP_LINK =
  "https://wa.me/526692252203?text=Hola!%20Me%20gustar%C3%ADa%20agendar%20una%20cita%20en%20Avani%20Spa.";

const services = [
  {
    title: "Tratamientos Faciales",
    description:
      "Acné, manchas, flacidez facial y cicatrices. Protocolos personalizados con aparatología de última generación para resultados reales.",
    image: "/img/servicios-2.webp",
    alt: "Tratamientos faciales en Avani Spa Mazatlán",
  },
  {
    title: "Remodelación Corporal",
    description:
      "Grasa localizada, flacidez, estrías y cicatrices. Tecnología avanzada y certificada para transformar tu cuerpo de forma segura.",
    image: "/img/servicios-1.webp",
    alt: "Remodelación corporal en Avani Spa Mazatlán",
  },
  {
    title: "Depilación Definitiva",
    description:
      "Elimina el vello no deseado de forma segura y permanente con nuestros equipos certificados y cosmiatras especializadas.",
    image: "/img/servicios-3.webp",
    alt: "Depilación definitiva en Avani Spa Mazatlán",
  },
];

const benefits = [
  "Tecnología avanzada y aparatología certificada",
  "Protocolos personalizados según tus necesidades",
  "Cosmiatras en constante capacitación",
  "Resultados visibles desde las primeras sesiones",
  "Más de mil clientas que ya confiaron en nosotras",
  "Un ambiente diseñado para que te sientas cómoda, segura y apapachada",
];

const stats = [
  { value: "+1,000", label: "Clientas satisfechas" },
  { value: "100%", label: "Aparatología certificada" },
  { value: "7+", label: "Tipos de tratamientos" },
  { value: "★★★★★", label: "Atención personalizada" },
];

// ── Variants ────────────────────────────────────────────────
const t: Transition = { duration: 0.65, ease: "easeOut" };
const tSlow: Transition = { duration: 0.7, ease: "easeOut" };
const tFast: Transition = { duration: 0.5, ease: "easeOut" };

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: t },
};

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -48 },
  show: { opacity: 1, x: 0, transition: tSlow },
};

const fadeRight: Variants = {
  hidden: { opacity: 0, x: 48 },
  show: { opacity: 1, x: 0, transition: tSlow },
};

const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1, transition: tFast },
};

// Parent variant that staggers children
const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

// Viewport config for scroll-triggered animations
const vp = { once: true, margin: "-80px" };

// ── Helper ───────────────────────────────────────────────────
function WhatsAppIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-5 h-5 shrink-0"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

// ── Page ─────────────────────────────────────────────────────
export default function Home() {
  return (
    <div className="min-h-screen bg-sand-light">
      <Navbar />

      {/* ── HERO ─────────────────────────────────────────── */}
      <section id="inicio" className="bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text — staggered on mount */}
          <motion.div
            className="flex flex-col gap-6"
            variants={container}
            initial="hidden"
            animate="show"
          >
            <motion.span
              variants={fadeUp}
              className="text-olive-light text-sm font-medium tracking-widest uppercase"
            >
              Spa en Mazatlán
            </motion.span>

            <motion.h1
              variants={fadeUp}
              className="font-playfair text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-olive leading-tight"
            >
              Donde los cambios{" "}
              <em className="italic">reales</em>{" "}
              suceden
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="text-lg leading-relaxed max-w-lg"
              style={{ color: "rgba(44,44,44,0.7)" }}
            >
              Acné, manchas, flacidez, grasa localizada, cicatrices, estrías o
              vello no deseado — tenemos el tratamiento que necesitas con
              tecnología avanzada y cosmiatras certificadas.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-4 mt-2"
            >
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-olive text-white px-8 py-4 rounded-full text-base font-medium hover:bg-olive-light transition-colors"
              >
                <WhatsAppIcon />
                Agendar por WhatsApp
              </a>
              <a
                href="#servicios"
                className="flex items-center justify-center border-2 border-olive text-olive px-8 py-4 rounded-full text-base font-medium hover:bg-olive hover:text-white transition-colors"
              >
                Ver tratamientos
              </a>
            </motion.div>
          </motion.div>

          {/* Image — slides in from right */}
          <motion.div
            className="relative"
            variants={fadeRight}
            initial="hidden"
            animate="show"
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <div className="absolute -inset-3 bg-mint-light/50 rounded-3xl" />
            <div className="relative h-[480px] lg:h-[560px] rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/img/post-1.jpg"
                alt="Avani Spa Mazatlán"
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── SERVICES ─────────────────────────────────────── */}
      <section id="servicios" className="py-24 bg-sand-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section heading */}
          <motion.div
            className="text-center mb-16"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={vp}
          >
            <motion.span
              variants={fadeUp}
              className="text-olive-light text-sm font-medium tracking-widest uppercase"
            >
              Lo que hacemos
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className="font-playfair text-4xl font-bold text-olive mt-3"
            >
              Nuestros Tratamientos
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-xl mx-auto leading-relaxed"
              style={{ color: "rgba(44,44,44,0.6)" }}
            >
              Contamos con tecnología avanzada y aparatología certificada
              para cada tipo de tratamiento, adaptado a tus necesidades.
            </motion.p>
          </motion.div>

          {/* Cards — staggered */}
          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={vp}
          >
            {services.map((service) => (
              <motion.div
                key={service.title}
                variants={fadeUp}
                className="bg-cream rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-playfair text-xl font-semibold text-olive mb-3">
                    {service.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: "rgba(44,44,44,0.6)" }}>
                    {service.description}
                  </p>
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-block text-sm font-medium text-olive-light hover:text-olive transition-colors"
                  >
                    Agendar cita →
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── BENEFITS ─────────────────────────────────────── */}
      <section className="py-24 bg-mint-light">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Benefits list — slides from left */}
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={vp}
            >
              <motion.span
                variants={fadeLeft}
                className="text-olive text-sm font-medium tracking-widest uppercase"
              >
                ¿Por qué nosotras?
              </motion.span>
              <motion.h2
                variants={fadeLeft}
                className="font-playfair text-4xl font-bold text-olive mt-3 mb-8 leading-tight"
              >
                Tu bienestar es nuestra prioridad
              </motion.h2>
              <div className="flex flex-col gap-5">
                {benefits.map((benefit, i) => (
                  <motion.div
                    key={i}
                    variants={fadeLeft}
                    className="flex items-start gap-4"
                  >
                    <span className="mt-1 shrink-0 w-5 h-5 rounded-full bg-olive flex items-center justify-center">
                      <span className="text-white text-xs font-bold">✓</span>
                    </span>
                    <p className="leading-relaxed" style={{ color: "rgba(44,44,44,0.7)" }}>
                      {benefit}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Stats grid — scale in staggered */}
            <motion.div
              className="grid grid-cols-2 gap-5"
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={vp}
            >
              {stats.map((stat) => (
                <motion.div
                  key={stat.value}
                  variants={scaleIn}
                  className="bg-white/70 backdrop-blur-sm rounded-2xl p-6 shadow-sm"
                >
                  <div className="font-playfair text-3xl font-bold text-olive mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm" style={{ color: "rgba(44,44,44,0.6)" }}>
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────── */}
      <section id="nosotros" className="py-24 bg-cream">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image — slides from left */}
            <motion.div
              className="relative order-2 lg:order-1"
              variants={fadeLeft}
              initial="hidden"
              whileInView="show"
              viewport={vp}
            >
              <div className="relative h-[480px] rounded-2xl overflow-hidden shadow-lg">
                <Image
                  src="/img/nosotros.jpg"
                  alt="Equipo de Avani Spa Mazatlán"
                  fill
                  className="object-cover"
                />
              </div>
              <motion.div
                className="absolute -bottom-5 -right-5 bg-olive text-white rounded-2xl p-5 shadow-xl"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={vp}
                transition={{ duration: 0.5, delay: 0.4, ease: "easeOut" }}
              >
                <div className="font-playfair text-xl font-bold">Mazatlán</div>
                <div className="text-xs mt-0.5" style={{ color: "rgba(255,255,255,0.7)" }}>
                  Tu spa de confianza
                </div>
              </motion.div>
            </motion.div>

            {/* Text — slides from right */}
            <motion.div
              className="order-1 lg:order-2 flex flex-col gap-6"
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={vp}
            >
              <motion.span
                variants={fadeRight}
                className="text-olive-light text-sm font-medium tracking-widest uppercase"
              >
                Quiénes somos
              </motion.span>
              <motion.h2
                variants={fadeRight}
                className="font-playfair text-4xl font-bold text-olive leading-tight"
              >
                Un equipo que se preocupa por ti
              </motion.h2>
              <motion.p
                variants={fadeRight}
                className="leading-relaxed"
                style={{ color: "rgba(44,44,44,0.7)" }}
              >
                En Avani Spa somos un equipo de cosmiatras certificadas y en
                constante capacitación, dedicadas a ofrecerte los mejores
                resultados con la más alta tecnología disponible en Mazatlán.
              </motion.p>
              <motion.p
                variants={fadeRight}
                className="leading-relaxed"
                style={{ color: "rgba(44,44,44,0.7)" }}
              >
                Entendemos que cada persona es única, por eso diseñamos
                protocolos personalizados adaptados a tus necesidades
                específicas. Nuestro ambiente fue creado para que te sientas
                cómoda, segura y apapachada en cada visita.
              </motion.p>
              <motion.a
                variants={fadeRight}
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-olive text-white px-7 py-3.5 rounded-full text-sm font-medium hover:bg-olive-light transition-colors w-fit"
              >
                <WhatsAppIcon />
                Agendar mi cita
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CONTACT CTA ──────────────────────────────────── */}
      <section id="contacto" className="py-28 bg-olive">
        <motion.div
          className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={vp}
        >
          <motion.h2
            variants={fadeUp}
            className="font-playfair text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight"
          >
            ¿Lista para verte increíble?
          </motion.h2>
          <motion.p
            variants={fadeUp}
            className="text-lg mb-10 leading-relaxed"
            style={{ color: "rgba(255,255,255,0.7)" }}
          >
            Agenda tu cita ahora mismo por WhatsApp y comienza tu
            transformación. Estamos aquí para asesorarte.
          </motion.p>
          <motion.a
            variants={scaleIn}
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white text-olive px-10 py-5 rounded-full text-lg font-medium hover:bg-sand-light transition-colors shadow-lg"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
          >
            <WhatsAppIcon />
            Agendar por WhatsApp
          </motion.a>
          <motion.p
            variants={fadeUp}
            className="mt-8 text-sm"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            Tel: 669 225 2203 · Mazatlán, Sinaloa
          </motion.p>
        </motion.div>
      </section>

      {/* ── FOOTER ───────────────────────────────────────── */}
      <footer className="bg-foreground py-12">
        <motion.div
          className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={vp}
          transition={{ duration: 0.6 }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <Image
              src="/avani-logo.png"
              alt="Avani Spa"
              width={110}
              height={44}
              className="h-20 w-auto brightness-0 invert"
            />
            <div className="flex gap-8">
              {[
                { label: "Inicio", href: "#inicio" },
                { label: "Servicios", href: "#servicios" },
                { label: "Nosotras", href: "#nosotros" },
                { label: "Contacto", href: "#contacto" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm hover:text-white/80 transition-colors"
                  style={{ color: "rgba(255,255,255,0.4)" }}
                >
                  {link.label}
                </a>
              ))}
            </div>
            <p className="text-sm" style={{ color: "rgba(255,255,255,0.3)" }}>
              © 2026 Avani Spa Mazatlán
            </p>
          </div>
        </motion.div>
      </footer>
    </div>
  );
}
