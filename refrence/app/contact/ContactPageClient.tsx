"use client";

import React, { useState } from "react";
import { Footer } from "@/app/components";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";

interface ContactInfo {
  _id: string;
  address?: string;
  phone?: string;
  email?: string;
  hours?: string;
  facebookUrl?: string;
  xUrl?: string;
  instagramUrl?: string;
  mapImage?: string;
}

interface Props {
  contactInfo: ContactInfo | null;
}

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
  </svg>
);

const XIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932 6.064-6.932zm-1.294 19.497h2.039L6.486 3.24H4.298l13.309 17.41z" />
  </svg>
);

const InstaIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.063 1.366-.333 2.633-1.308 3.608-.975.975-2.242 1.245-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.063-2.633-.333-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.245 3.608-1.308 1.266-.058 1.646-.07 4.85-.07m0-2.163c-3.259 0-3.667.014-4.947.072-1.602.073-2.697.327-3.655 1.286-.959.958-1.213 2.053-1.286 3.655-.058 1.28-.072 1.688-.072 4.947s.014 3.667.072 4.947c.073 1.602.327 2.697 1.286 3.655.958.959 2.053 1.213 3.655 1.286 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c1.602-.073 2.697-.327 3.655-1.286.958-.959 1.213-2.053 1.286-3.655.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.073-1.602-.327-2.697-1.286-3.655-.959-.958-2.053-1.213-3.655-1.286-1.28-.058-1.68-.072-4.947-.072zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.441 1.441 1.441c.795 0 1.439-.645 1.439-1.441s-.644-1.44-1.439-1.44z" />
  </svg>
);

export default function ContactPageClient({ contactInfo }: Props) {
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("sending");
    setTimeout(() => setFormStatus("sent"), 1500);
  };

  const info = contactInfo || ({} as ContactInfo);

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      <section className="relative overflow-hidden bg-gray-900 pt-28 pb-16 text-white border-b border-white/5">
        <div className="absolute inset-0 bg-[url('/images/hero-road.jpg')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 to-gray-900" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center">
          <h1 className="text-4xl font-extrabold md:text-5xl lg:text-6xl">
            Contactez-<span className="text-drc-blue">nous</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/70">
            Nous sommes à votre écoute pour toute question, demande d&apos;information ou partenariat.
            N&apos;hésitez pas à nous joindre via le formulaire ci-dessous.
          </p>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-gray-100 bg-white p-8 shadow-2xl shadow-gray-200/50 md:p-12">
                <h2 className="text-2xl font-bold text-gray-900 mb-8">Envoyez un message</h2>
                {formStatus === "sent" ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center animate-fade-in-up">
                    <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-green-600">
                      <Send size={40} />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">Message envoyé !</h3>
                    <p className="mt-2 text-gray-500">Merci de nous avoir contactés. Nous vous répondrons dans les plus brefs délais.</p>
                    <button onClick={() => setFormStatus("idle")} className="mt-8 text-sm font-bold text-drc-blue hover:underline">
                      Envoyer un autre message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Nom Complet</label>
                        <input required type="text" placeholder="Ex: Jean Mukendi" className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-drc-blue focus:bg-white focus:outline-none transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Adresse Email</label>
                        <input required type="email" placeholder="Ex: jean.m@example.cd" className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-drc-blue focus:bg-white focus:outline-none transition-all" />
                      </div>
                    </div>
                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Téléphone</label>
                        <input type="tel" placeholder="+243 ..." className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-drc-blue focus:bg-white focus:outline-none transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700">Sujet</label>
                        <select className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-drc-blue focus:bg-white focus:outline-none transition-all">
                          <option>Information Générale</option>
                          <option>Partenariat Public-Privé</option>
                          <option>Appel d&apos;Offres</option>
                          <option>Réclamation / Feedback</option>
                        </select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-bold text-gray-700">Votre Message</label>
                      <textarea required rows={6} placeholder="Comment pouvons-nous vous aider ?" className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm focus:border-drc-blue focus:bg-white focus:outline-none transition-all resize-none" />
                    </div>
                    <button type="submit" disabled={formStatus === "sending"} className="group flex w-full items-center justify-center gap-3 rounded-xl bg-drc-blue py-4 text-sm font-bold text-white shadow-lg shadow-drc-blue/30 transition hover:bg-drc-blue-dark disabled:opacity-50">
                      {formStatus === "sending" ? "Envoi en cours..." : "Envoyer le message"}
                      <Send size={18} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </button>
                  </form>
                )}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-4">
                <div className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-6 transition hover:shadow-lg">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-drc-blue/10 text-drc-blue">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Notre Adresse</h4>
                    <p className="mt-1 text-sm text-gray-500 leading-relaxed">{info.address || "Avenue Kasavubu, Immeuble du Gouvernorat, Lubumbashi, Haut-Katanga"}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-6 transition hover:shadow-lg">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-drc-blue/10 text-drc-blue">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Téléphone</h4>
                    <p className="mt-1 text-sm text-gray-500">{info.phone || "+243 810 032 125"}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-6 transition hover:shadow-lg">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-drc-blue/10 text-drc-blue">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Email</h4>
                    <p className="mt-1 text-sm text-gray-500">{info.email || "contact@minitp-rdc.cd"}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-6 transition hover:shadow-lg">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-drc-blue/10 text-drc-blue">
                    <Clock size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Heures d&apos;ouverture</h4>
                    <p className="mt-1 text-sm text-gray-500">{info.hours || "Lundi - Vendredi: 08:00 - 16:00"}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-gray-900 p-8 text-white shadow-xl border border-white/5">
                <h4 className="text-xl font-bold mb-4">Suivez-nous</h4>
                <p className="text-sm text-gray-400 mb-6">Restez informé de nos projets et actualités sur nos réseaux sociaux.</p>
                <div className="flex gap-4">
                  {[
                    { icon: FacebookIcon, label: "Facebook", href: info.facebookUrl || "https://web.facebook.com/profile.php?id=61572038103330" },
                    { icon: XIcon, label: "X", href: info.xUrl || "#" },
                    { icon: InstaIcon, label: "Instagram", href: info.instagramUrl || "#" }
                  ].map((s, i) => (
                    <a key={i} href={s.href} target={s.href !== "#" ? "_blank" : undefined} rel={s.href !== "#" ? "noopener noreferrer" : undefined} className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-drc-blue hover:scale-110 active:scale-95 border border-white/10" aria-label={s.label}>
                      <s.icon />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="h-[400px] w-full bg-gray-100 relative overflow-hidden">
        {info.mapImage ? (
          <img src={info.mapImage} alt="Carte de localisation du Ministère" loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <img src="/images/map.png" alt="Carte de localisation du Ministère des Infrastructures et Travaux Publics" loading="lazy" className="h-full w-full object-cover" />
        )}
      </section>

      <Footer />
    </div>
  );
}
