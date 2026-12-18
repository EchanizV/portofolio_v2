"use client";

import { Check, Copy, Mail, MapPin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/portfolio";

export function Location() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const clock = new Intl.DateTimeFormat("fr-FR", {
      timeZone: "Europe/Paris",
      hour: "2-digit",
      minute: "2-digit",
    });
    let timer: number;
    function updateClock() {
      setTime(clock.format(new Date()));
      timer = window.setTimeout(updateClock, 60_000 - (Date.now() % 60_000));
    }
    updateClock();
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="location">
      <span>
        <MapPin size={18} />
        {profile.location}
      </span>
      <time aria-label={"Heure de Paris " + time}>{time}</time>
    </div>
  );
}

export function Contact() {
  const [feedback, setFeedback] = useState("");
  const timeout = useRef<number | undefined>(undefined);
  const address = useRef<HTMLAnchorElement>(null);

  useEffect(() => () => clearTimeout(timeout.current), []);
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setFeedback("Adresse copiée");
    } catch {
      const selection = window.getSelection();
      if (address.current && selection) {
        selection.selectAllChildren(address.current);
      }
      setFeedback("Copie l’adresse sélectionnée");
    }
    clearTimeout(timeout.current);
    timeout.current = window.setTimeout(() => setFeedback(""), 3000);
  }

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <span className="mail-art" aria-hidden="true">
        <Mail size={47} strokeWidth={1.75} />
      </span>
      <h2 id="contact-title">On en parle ?</h2>
      <p>Un projet, une question ou simplement envie d’échanger ?</p>
      <div className="address">
        <a ref={address} href={"mailto:" + profile.email}>
          {profile.email}
        </a>
        <button
          type="button"
          className="round"
          onClick={copyEmail}
          aria-label="Copier l’adresse e-mail"
          title="Copier l’adresse e-mail"
        >
          {feedback === "Adresse copiée" ? <Check size={18} /> : <Copy size={18} />}
        </button>
        <span className="copy-result" role="status">
          {feedback}
        </span>
      </div>
    </section>
  );
}
