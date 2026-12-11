"use client";
// app/dashboard/DashboardHeader.tsx
import { useState } from 'react';

export function DashboardCover({ src }: { src: string }) {
  const [ok, setOk] = useState(true);
  return ok ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="db-cover-img" src={src} alt="" onError={() => setOk(false)} />
  ) : null;
}

export function DashboardLogo({ src, name }: { src: string; name: string }) {
  const [ok, setOk] = useState(true);
  const ini = name
    .split(/[\s'’-]+/)
    .filter((w) => w.length > 1)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();

  return (
    <div className="db-logo">
      <span>{ini}</span>
      {ok && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={`Logo ${name}`} onError={() => setOk(false)} />
      )}
    </div>
  );
}