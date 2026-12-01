"use client";
import React, { useEffect, useRef, useState } from "react";
import {
  Phone,
  MapPin,
  Clock,
  Star,
  MessageCircle,
  CreditCard,
  ShieldCheck,
  Stethoscope,
  ScanLine,
  Smile,
  ArrowUpRight,
  Check,
} from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/77759464615?text=" +
  encodeURIComponent("Здравствуйте! Пишу из приложения 2ГИС.");
const TWOGIS_URL = "https://2gis.kz/karaganda/firm/70000001047298983";

const services = [
  { icon: Stethoscope, title: "Имплантация", desc: "Малоинвазивные импланты — современный тренд. Восстановление зуба без долгого заживления.", price: "от 120 000 ₸" },
  { icon: Smile, title: "Ортодонтия", desc: "Взрослый ортодонт: исправление прикуса и выравнивание зубов под контролем специалиста.", price: "от 90 000 ₸" },
  { icon: ShieldCheck, title: "Ортопедия", desc: "Взрослый стоматолог-ортопед: коронки, протезирование и эстетическая реставрация.", price: "от 45 000 ₸" },
  { icon: ScanLine, title: "Хирургия и пародонтология", desc: "Стоматолог-хирург и пародонтолог. Прицельный снимок зуба прямо в клинике.", price: "от 15 000 ₸" },
];

const gallery = [
  { src: "/uploads/url-asset-21127e04e382.jpg", alt: "Стоматологический кабинет с креслом" },
  { src: "/uploads/url-asset-d3ca6d2a7eb4.jpg", alt: "Кабинет стоматолога с установкой и лампой" },
  { src: "/uploads/url-asset-4ea663d25a4f.jpg", alt: "Светлый стоматологический кабинет" },
];

const facts = [
  "Подтверждённый рейтинг 4.9 из 5",
  "176 оценок · 106 отзывов",
  "Оплата картой, наличными и по QR",
  "Прицельный снимок зуба на месте",
];

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
    </svg>
  );
}

/** Photo with a branded fallback if the file in /public/uploads is missing. */
function Photo({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  // The image may fail before hydration, so check its state once mounted.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);
  if (failed) {
    return (
      <div role="img" aria-label={alt} className={`grid place-items-center bg-[#e8f0fc] text-[#1f5fbf] ${className}`}>
        <Smile size={40} strokeWidth={1.5} />
      </div>
    );
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={ref} src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} className={`object-cover ${className}`} />;
}

export default function Page() {
  const [tab, setTab] = useState<"services" | "about">("services");

  return (
    <div className="w-full min-h-screen bg-[#f4f8fe] text-[#0f1f3a] overflow-x-hidden">
      {/* Header */}
      <header className="bg-[#ffffff] border-b border-[#0f1f3a]/10">
        <div className="w-full max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-3">
          <a href="#top" className="flex items-center gap-2 shrink-0">
            <span className="w-9 h-9 grid place-items-center bg-[#1f5fbf] text-[#ffffff] rounded-full font-display text-sm">S</span>
            <span className="font-display font-bold tracking-tight text-lg">SmileStom<span className="text-[#1f5fbf]">Kz</span></span>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            <a href="#services" className="hover:text-[#1f5fbf] transition-colors">Услуги</a>
            <a href="#gallery" className="hover:text-[#1f5fbf] transition-colors">Клиника</a>
            <a href="#contacts" className="hover:text-[#1f5fbf] transition-colors">Контакты</a>
          </nav>
          <a href="tel:+77212413800" aria-label="Позвонить +7 (7212) 41-38-00" className="inline-flex items-center gap-2 bg-[#1f5fbf] text-[#ffffff] px-4 py-2 rounded-full text-sm font-medium hover:bg-[#174a96] transition-colors shrink-0">
            <Phone size={15} /> <span className="hidden sm:inline">+7 (7212) 41-38-00</span>
          </a>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section id="top" className="w-full max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 pt-10 pb-14 grid lg:grid-cols-2 gap-10 items-center">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-2 bg-[#e8f0fc] text-[#1f5fbf] px-3 py-1.5 rounded-full text-xs font-semibold mb-5">
              <Star size={13} className="fill-[#1f5fbf]" /> 4.9 · 176 оценок · 106 отзывов
            </div>
            <h1 className="font-display font-bold text-3xl sm:text-5xl 2xl:text-6xl leading-[1.05] tracking-tight [overflow-wrap:anywhere] sm:[overflow-wrap:normal]">
              Малоинвазивные импланты — <span className="text-[#1f5fbf]">современный тренд</span>
            </h1>
            <p className="mt-5 text-[#0f1f3a]/70 text-base sm:text-lg max-w-xl">
              Частная стоматология SmileStomKz в Караганде. Хирургия, ортодонтия, ортопедия и пародонтология — бережно и по делу.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[#1f5fbf] text-[#ffffff] px-5 py-3 rounded-full font-medium hover:bg-[#174a96] transition-colors">
                <MessageCircle size={17} /> Записаться в WhatsApp
              </a>
              <a href="tel:+77759464615" className="inline-flex items-center gap-2 border border-[#0f1f3a]/20 px-5 py-3 rounded-full font-medium hover:border-[#1f5fbf] hover:text-[#1f5fbf] transition-colors">
                <Phone size={17} /> +7 775 946-46-15
              </a>
            </div>
          </div>
          <div className="relative min-w-0">
            <Photo src="/uploads/url-asset-21127e04e382.jpg" alt="Стоматологический кабинет с креслом" className="w-full h-[320px] sm:h-[420px] rounded-2xl" />
            <div className="absolute bottom-4 left-4 bg-[#ffffff] px-4 py-2 rounded-xl text-sm font-medium shadow-sm flex items-center gap-2">
              <MapPin size={15} className="text-[#1f5fbf]" /> пр. Бухар-жырау, 3
            </div>
          </div>
        </section>

        {/* Services / About tabs */}
        <section id="services" className="w-full max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 pb-16">
          <div className="flex gap-2 mb-8" role="tablist">
            <button role="tab" aria-selected={tab === "services"} onClick={() => setTab("services")} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${tab === "services" ? "bg-[#1f5fbf] text-[#ffffff]" : "bg-[#e8f0fc] text-[#1f5fbf]"}`}>Услуги</button>
            <button role="tab" aria-selected={tab === "about"} onClick={() => setTab("about")} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${tab === "about" ? "bg-[#1f5fbf] text-[#ffffff]" : "bg-[#e8f0fc] text-[#1f5fbf]"}`}>О клинике</button>
          </div>

          {tab === "services" ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {services.map((s) => (
                <div key={s.title} className="bg-white p-6 rounded-2xl border border-[#0f1f3a]/8 hover:border-[#1f5fbf]/40 transition-colors flex flex-col">
                  <s.icon size={26} className="text-[#1f5fbf]" />
                  <h3 className="font-display font-medium text-base mt-4 break-words">{s.title}</h3>
                  <p className="text-sm text-[#0f1f3a]/65 mt-2 leading-relaxed flex-1">{s.desc}</p>
                  <div className="mt-4 pt-4 border-t border-[#0f1f3a]/10 font-display font-bold text-[#1f5fbf] text-lg">{s.price}</div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid lg:grid-cols-2 gap-6 items-center bg-white rounded-2xl p-6 sm:p-10 border border-[#0f1f3a]/8">
              <div className="min-w-0">
                <h2 className="font-display font-bold text-2xl sm:text-3xl">Почему нам доверяют</h2>
                <ul className="mt-5 space-y-3">
                  {facts.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-[#0f1f3a]/80">
                      <Check size={18} className="text-[#1f5fbf] mt-0.5 shrink-0" /> <span className="min-w-0">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Photo src="/uploads/url-asset-4ea663d25a4f.jpg" alt="Светлый стоматологический кабинет" className="w-full h-64 rounded-xl" />
            </div>
          )}
        </section>

        {/* Gallery */}
        <section id="gallery" className="w-full max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 pb-16">
          <h2 className="font-display font-bold text-2xl sm:text-3xl mb-6">Внутри клиники</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {gallery.map((g) => (
              <Photo key={g.src} src={g.src} alt={g.alt} className="w-full h-64 rounded-2xl" />
            ))}
          </div>
        </section>

        {/* Contacts */}
        <section id="contacts" className="w-full max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 pb-16">
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="bg-[#1f5fbf] text-[#ffffff] rounded-2xl p-8 sm:p-10 min-w-0">
              <h2 className="font-display font-bold text-2xl sm:text-3xl">Как нас найти</h2>
              <p className="mt-4 flex items-start gap-3 text-[#ffffff]/85"><MapPin size={18} className="mt-0.5 shrink-0" /> <span className="min-w-0">г. Караганда, проспект Бухар-жырау, 3, Михайловка м-н, 100012</span></p>
              <p className="mt-3 flex items-start gap-3 text-[#ffffff]/85"><Clock size={18} className="mt-0.5 shrink-0" /> <span className="min-w-0">Пн–Пт: 09:00–13:00, 14:00–19:00 · Сб: 10:00–16:00</span></p>
              <p className="mt-3 flex items-start gap-3 text-[#ffffff]/85"><CreditCard size={18} className="mt-0.5 shrink-0" /> <span className="min-w-0">Карта, наличные, QR-оплата</span></p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={TWOGIS_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 bg-[#ffffff] text-[#1f5fbf] px-5 py-3 rounded-full font-medium hover:bg-white transition-colors">
                  <MapPin size={16} /> Построить маршрут <ArrowUpRight size={15} />
                </a>
                <a href="https://instagram.com/smilestomkz" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 border border-[#ffffff]/40 px-5 py-3 rounded-full font-medium hover:bg-[#ffffff]/10 transition-colors">
                  <InstagramIcon size={16} /> Instagram
                </a>
              </div>
            </div>
            <Photo src="/uploads/url-asset-61fd13838c60.jpg" alt="Здание стоматологической клиники" className="w-full h-72 sm:h-96 lg:h-full lg:min-h-[280px] rounded-2xl" />
          </div>
        </section>
      </main>

      <footer className="border-t border-[#0f1f3a]/10">
        <div className="w-full max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#0f1f3a]/60 text-center sm:text-left">
          <span className="font-display font-medium text-[#0f1f3a]">SmileStomKz · Караганда</span>
          <span className="break-words">
            <a href="mailto:smilestomkz.21@mail.ru" className="hover:text-[#1f5fbf]">smilestomkz.21@mail.ru</a> ·{" "}
            <a href="tel:+77212413800" className="hover:text-[#1f5fbf]">+7 (7212) 41-38-00</a>
          </span>
        </div>
        <p className="w-full max-w-[1760px] mx-auto px-5 sm:px-8 lg:px-12 pb-6 text-xs text-[#0f1f3a]/45">
          Фото временные, с Wikimedia Commons: Harrison Keely (CC BY 4.0), Bjoertvedt (CC BY-SA 3.0), Rakoon (CC0), Tokumeigakarinoaoshima (CC0).
        </p>
      </footer>
    </div>
  );
}
