import { useState } from "react";
import { MessageCircle, X, Phone, ArrowRight } from "lucide-react";

const PHONE = "+212661606124";

type Msg = { from: "bot" | "user"; text: string };

const ANSWERS: Record<string, string> = {
  "Demander un devis":
    "Pour une demande de devis, le plus simple est de remplir le formulaire de contact en bas de page. Un interlocuteur de NC Works reviendra vers vous.",
  "Climatisation / ventilation":
    "NC Works intervient en climatisation et ventilation, dans le cadre de son pôle Confort climatique. Pour étudier votre besoin précis, un échange avec l'équipe est nécessaire.",
  Chauffage:
    "Le chauffage fait partie des activités de NC Works (pôle Confort climatique). Pour toute question spécifique, contactez directement l'équipe.",
  "Plomberie / sanitaire":
    "NC Works réalise des installations de plomberie et sanitaire. Pour les détails de votre projet, l'équipe pourra vous répondre directement.",
  "Protection incendie":
    "NC Works intervient en protection contre l'incendie (PCI), désenfumage et extinction automatique. Pour une question technique précise, un contact humain est préférable.",
  "Traitement d'air":
    "Le traitement d'air fait partie des expertises de NC Works. Pour en parler concrètement, contactez l'équipe.",
  "Piscine / filtration":
    "NC Works propose la filtration de piscine ainsi que des cascades. Pour votre projet, l'équipe pourra vous orienter.",
  "Contacter NC Works":
    "NC Works — 45, rue Abdelkader Mouftakar, 2e étage, 20000 Casablanca. Téléphone : +212 661 606 124.",
};

export function ChatBot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Bonjour, je suis l'assistant NC Works. Sur quel sujet puis-je vous orienter ?" },
  ]);

  const pick = (k: string) =>
    setMsgs((m) => [...m, { from: "user", text: k }, { from: "bot", text: ANSWERS[k] ?? "" }]);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="flex h-[min(560px,75vh)] w-[min(360px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
          <div className="flex items-center justify-between bg-ink px-4 py-3 text-ink-foreground">
            <div>
              <p className="font-display text-sm font-semibold">Assistant NC Works</p>
              <p className="text-xs text-ink-muted">Informations générales · relais vers l'équipe</p>
            </div>
            <button aria-label="Fermer" onClick={() => setOpen(false)} className="rounded p-1 hover:bg-ink-2">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={
                  m.from === "bot"
                    ? "max-w-[85%] rounded-xl rounded-tl-sm bg-muted px-3 py-2 text-foreground"
                    : "ml-auto max-w-[85%] rounded-xl rounded-tr-sm bg-primary px-3 py-2 text-primary-foreground"
                }
              >
                {m.text}
              </div>
            ))}
            {msgs.length > 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                <a href={`tel:${PHONE}`} className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground">
                  <Phone className="h-3 w-3" /> Appeler l'équipe
                </a>
                <a href="#contact" onClick={() => setOpen(false)} className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-semibold">
                  Formulaire <ArrowRight className="h-3 w-3" />
                </a>
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5 border-t border-border p-3">
            {Object.keys(ANSWERS).map((k) => (
              <button key={k} onClick={() => pick(k)} className="rounded-full border border-border bg-background px-2.5 py-1 text-xs hover:border-primary hover:text-primary">
                {k}
              </button>
            ))}
          </div>
        </div>
      )}
      <button
        aria-label="Ouvrir l'assistant"
        onClick={() => setOpen((o) => !o)}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-xl transition-transform hover:scale-105"
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
