"use client";
import { useEffect, useRef, useState } from "react";
import { useCountUp, fr } from "./useCountUp";

function Stat({ value, decimals = 0, suffix = "", label, run }:
  { value: number; decimals?: number; suffix?: string; label: string; run: boolean }) {
  const v = useCountUp(value, run);
  return (
    <div className="stat">
      <p className="stat-n">{fr(v, decimals)}{suffix}</p>
      <p>{label}</p>
    </div>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setRun(true); io.disconnect(); } }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section className="stats bleed">
      <div className="wrap" ref={ref}>
        <h2>La transparence devient un critère de choix.</h2>
        <div className="stat-row">
          <Stat run={run} value={25.8} decimals={1} suffix=" %" label="des étudiants en France sont dans le privé" />
          <Stat run={run} value={108} label="établissements privés recensés dans la métropole rennaise" />
          <Stat run={run} value={33} suffix=" %" label="de ruptures brutes de contrats d'apprentissage fin 2025" />
        </div>
        <p className="stat-src">Sources mentionnées dans le dossier projet : Ministère / SIES, Audiar et DARES. Chiffres de contexte, à actualiser avant toute publication commerciale.</p>
      </div>
    </section>
  );
}