"use client";

import { useState } from "react";
import FloatingWidgets from "@/components/FloatingWidgets";
import Reveal from "@/components/Reveal";
import {
  ShieldCheck,
  Truck,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  Sunrise,
  Feather,
  BadgePercent,
} from "lucide-react";

const WHATSAPP_NUMBER = "923159687096";

const PACKS = [
  {
    id: "single",
    label: "Single Brush",
    price: "Rs 550",
    oldPrice: "Rs 777",
    tag: "Launch Offer",
    desc: "1x THE V++ARC Toothbrush • Free DC in Karachi",
  },
  {
    id: "duo",
    label: "Duo Pack (2x)",
    price: "Rs 1,050",
    oldPrice: "Rs 1,554",
    tag: "Popular",
    desc: "2x THE V++ARC Toothbrushes • Ideal for couples",
  },
  {
    id: "family",
    label: "Family Pack (4x)",
    price: "Rs 1,990",
    oldPrice: "Rs 3,108",
    tag: "Best Value",
    desc: "4x THE V++ARC Toothbrushes • Complete home upgrade",
  },
];

const HIGHLIGHTS = [
  {
    icon: Sunrise,
    title: "The morning routine deserves better",
    text: "Start your day with a brush built for comfort, balance, and precision instead of settling for ordinary.",
  },
  {
    icon: Feather,
    title: "Designed for a gentler clean",
    text: "Tired of ordinary brush bristles? Ultra-soft precision tips clean effectively without harshness on gums.",
  },
  {
    icon: BadgePercent,
    title: "Real value — right to checkout",
    text: "No surprising markups at checkout. Clear launch pricing with Free Delivery in Karachi.",
  },
];

const FAQS = [
  {
    q: "Kya Karachi mein delivery bilkul free hai?",
    a: "Ji han! Karachi ke andar Free Delivery (Free DC) available hai aur aap Cash on Delivery (COD) par order kar sakte hain.",
  },
  {
    q: "THE V++ARC sensitive teeth aur gums ke liye kaisa hai?",
    a: "Isay gentle cleaning aur comfortable grip ke saath design kiya gaya hai taake rozana brushing smooth aur comfortable rahe.",
  },
  {
    q: "Order kaise place karna hai?",
    a: "Apna pack select karein aur 'Order on WhatsApp' button par click karein—pre-filled message ke saath chat khul jayegi.",
  },
];

export default function HomePage() {
  const [selectedPack, setSelectedPack] = useState(PACKS[0]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const waOrderLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    `Hi The Oral House! I want to order *${selectedPack.label}* (${selectedPack.price}).`
  )}`;

  return (
    <main className="min-h-screen bg-gradient-to-b from-teal-50/60 via-white to-slate-50 text-slate-900 overflow-x-clip">
      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-teal-100 transition-colors">
        <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-teal-700 flex items-center justify-center text-white">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight text-slate-900">
                The Oral House
              </span>
              <p className="text-[11px] text-teal-700 font-medium -mt-1">
                Brush, Smile, Shine
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Hero + Interactive Pack Selector */}
      <section className="max-w-6xl mx-auto px-5 py-14 md:py-20 grid md:grid-cols-2 gap-12 items-center">
        <Reveal className="space-y-6">
          <span className="inline-flex items-center gap-1.5 bg-teal-100 text-teal-900 text-xs font-semibold px-3.5 py-1.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5" /> THE V++ARC • Free DC Karachi
          </span>

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            The upgrade nobody notices —{" "}
            <span className="text-teal-700">until they use it.</span>
          </h1>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed">
            Designed for a gentler clean every morning. Pick your pack below and
            order directly on WhatsApp in seconds.
          </p>

          {/* Pack Selector */}
          <div className="grid grid-cols-3 gap-2.5">
            {PACKS.map((pack) => {
              const active = selectedPack.id === pack.id;
              return (
                <button
                  key={pack.id}
                  type="button"
                  onClick={() => setSelectedPack(pack)}
                  className={`text-left p-3 rounded-2xl border transition-all duration-300 ${
                    active
                      ? "bg-teal-700 text-white border-teal-700 shadow-md -translate-y-0.5"
                      : "bg-white text-slate-800 border-slate-200 hover:border-teal-300 hover:-translate-y-0.5"
                  }`}
                >
                  <span
                    className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                      active
                        ? "bg-white/20 text-white"
                        : "bg-teal-50 text-teal-800"
                    }`}
                  >
                    {pack.tag}
                  </span>
                  <p className="font-bold text-sm mt-1.5">{pack.label}</p>
                  <p className="text-base font-extrabold mt-0.5">
                    {pack.price}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Selected Price & CTA */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <div className="bg-white border border-teal-100 px-4 py-2.5 rounded-2xl shadow-sm transition-all duration-300">
              <span className="text-2xl font-extrabold text-teal-700">
                {selectedPack.price}
              </span>
              <span className="text-slate-400 line-through text-sm ml-2">
                {selectedPack.oldPrice}
              </span>
              <p className="text-xs text-slate-500">{selectedPack.desc}</p>
            </div>

            <a
              href={waOrderLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#10bd5a] hover:bg-[#20bd5a] text-white font-semibold px-6 py-3.5 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              <img
                src="/Socialmedia/whatsapp.webp"
                alt="WhatsApp"
                className="w-7 h-7 object-contain"
              />
              Order {selectedPack.label}
            </a>
          </div>

          <div className="flex flex-wrap gap-6 pt-2 text-sm text-slate-600">
            <span className="flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-teal-700" /> Free DC Karachi
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-teal-700" /> Cash on
              Delivery
            </span>
          </div>
        </Reveal>

        {/* Product Showcase Card */}
        <Reveal delay={150} className="bg-white rounded-3xl p-8 border border-teal-100 shadow-xl text-center space-y-4">
          <div className="aspect-square max-w-xs mx-auto rounded-2xl bg-gradient-to-tr from-teal-50 to-cyan-50 flex items-center justify-center border border-teal-100 overflow-hidden">
            {/* <img src="/v-arc-brush.png" alt="THE V++ARC" className="w-full h-full object-contain p-4" /> */}
            <div className="text-center p-6">
              <p className="text-xs uppercase tracking-widest text-teal-700 font-semibold">
                The Oral House
              </p>
              <h2 className="text-3xl font-black text-slate-800 mt-1">
                THE V++ARC
              </h2>
              <p className="text-xs text-slate-500 mt-2">
                Place product image at <code>/public/v-arc-brush.png</code>
              </p>
            </div>
          </div>
          <p className="text-sm text-slate-500">
            Have questions about pricing, delivery, or bundles? Tap{" "}
            <strong>Ask Assistant</strong> below!
          </p>
        </Reveal>
      </section>

      {/* Why THE V++ARC Section */}
      <section className="max-w-6xl mx-auto px-5 py-14 border-t border-slate-200/70">
        <Reveal className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">
            Why Switch to THE V++ARC?
          </h2>
          <p className="text-slate-600 text-sm md:text-base mt-2">
            Built for everyday comfort from your first morning brush to
            checkout.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-6">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={item.title}
                delay={idx * 120}
                className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg text-slate-900">
                  {item.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {item.text}
                </p>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-3xl mx-auto px-5 py-14">
        <Reveal>
          <h2 className="text-2xl font-extrabold text-slate-900 text-center mb-8">
            Quick Questions
          </h2>
        </Reveal>

        <div className="space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <Reveal
                key={item.q}
                delay={idx * 100}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full px-5 py-4 text-left font-semibold text-slate-800 flex items-center justify-between hover:bg-slate-50/70 transition-colors"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Smooth Accordion Expand */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                      {item.a}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Footer */}
      <Reveal>
        <footer className="border-t border-slate-200 bg-white py-8 text-center text-xs text-slate-500">
          <div className="flex justify-center items-center py-6 gap-12">
            <a
              href="https://www.facebook.com/share/1A3jjh7p9y/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform duration-300 hover:-translate-y-1 hover:scale-105"
            >
              <img
                src="/Socialmedia/facebook.webp"
                alt="Facebook"
                className="w-10 h-10 object-contain"
              />
            </a>
            <a
              href="https://www.instagram.com/the.oral.house/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform duration-300 hover:-translate-y-1 hover:scale-105"
            >
              <img
                src="/Socialmedia/instagram.webp"
                alt="Instagram"
                className="w-10 h-10 object-contain"
              />
            </a>
            <a
              href={waOrderLink}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform duration-300 hover:-translate-y-1 hover:scale-105"
            >
              <img
                src="/Socialmedia/whatsapp.webp"
                alt="WhatsApp"
                className="w-10 h-10 object-contain"
              />
            </a>
          </div>
          <p>© 2026 The Oral House (@the.oral.house) • All rights reserved.</p>
        </footer>
      </Reveal>

      <FloatingWidgets />
    </main>
  );
}