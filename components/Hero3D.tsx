"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// 3D loads only on the client, after first paint — keeps SEO and speed intact
const Scene3D = dynamic(() => import("./Scene3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center">
      <div className="h-72 w-56 animate-pulse rounded-2xl bg-slate-900/90 shadow-[0_0_60px_rgba(249,115,22,0.25)]" />
    </div>
  ),
});

function useIsLowEnd() {
  const [lowEnd, setLowEnd] = useState(false);
  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cores = (navigator as Navigator & { hardwareConcurrency?: number })
      .hardwareConcurrency;
    setLowEnd(isMobile || reduced || (cores ? cores <= 4 : false));
  }, []);
  return lowEnd;
}

/** Static CSS fallback: mini code terminal being "typed" by an agent */
function TerminalFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="w-64 rounded-xl bg-slate-900 p-4 shadow-2xl">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
        </div>
        <div className="font-code mt-3 space-y-1 text-[11px] leading-relaxed text-slate-400">
          <p><span className="text-orange-400">class</span> Agent {"{"}</p>
          <p className="pl-3">build() {"{"}</p>
          <p className="pl-6 text-orange-400">generate(code)</p>
          <p className="pl-6 text-green-400">✓ deploy → prod</p>
          <p className="pl-3">{"}"}</p>
          <p>{"}"}</p>
          <p className="text-orange-500">█</p>
        </div>
      </div>
    </div>
  );
}

export default function Hero3D() {
  const lowEnd = useIsLowEnd();

  return (
    <div className="absolute inset-0 -z-10" aria-hidden="true">
      {lowEnd ? (
        <TerminalFallback />
      ) : (
        <Scene3D />
      )}
    </div>
  );
}
