"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

// Fallback estático para reduced-motion / error / SSR (CSS-only, sin imagen)
function HeroDeviceFallback({ className }: { className?: string }) {
  return (
    <div className={`aspect-[9/19] max-w-xs mx-auto hidden lg:block rounded-2xl bg-gradient-to-br from-dys-surface via-dys-bg to-dys-surface border border-dys-border relative overflow-hidden ${className || ""}`}>
      {/* Marco del teléfono CSS */}
      <div className="absolute inset-0 flex items-center justify-center p-2">
        <div className="w-full h-full max-w-xs max-h-[600px] mx-auto bg-dys-bg rounded-xl border border-dys-border/50 relative overflow-hidden">
          {/* Notch superior */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-1.5 bg-dys-bg rounded-b-full border border-dys-border/30 border-t-0 z-10" />

          {/* Contenido de la pantalla */}
          <div className="absolute inset-4 flex flex-col items-center justify-center p-4 text-center">
            <svg className="w-12 h-12 mx-auto text-dys-primary/50 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
              <rect width="18" height="32" x="3" y="2" rx="2" ry="2" />
              <path d="M12 6v4M12 18v-4" />
              <circle cx="12" cy="16" r="1" />
            </svg>
            <p className="text-dys-text font-semibold text-sm sm:text-base">Mesonero</p>
            <p className="text-dys-muted text-xs sm:text-sm mt-1 max-w-[200px]">Tu cliente toca la mesa y el mesonero lo ve al instante</p>

            {/* Botones demo */}
            <div className="mt-6 flex flex-col gap-2 w-full max-w-xs mx-auto">
              <button className="py-2 px-4 bg-dys-primary text-dys-on-primary rounded-lg text-xs font-semibold">Llamar al mesonero</button>
              <button className="py-2 px-4 bg-dys-text/10 text-dys-text rounded-lg text-xs font-semibold border border-dys-border">Pedir la cuenta</button>
              <button className="py-2 px-4 bg-dys-text/10 text-dys-text rounded-lg text-xs font-semibold border border-dys-border">Pedir agua</button>
            </div>

            <p className="mt-4 text-dys-muted text-[10px]">Demo real → escanea o abre en <a href="/restaurantes" className="underline text-dys-link">/restaurantes</a></p>
          </div>
        </div>
      </div>

      {/* Sombra del teléfono */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-4 bg-dys-bg/30 rounded-full blur-2xl -z-10" />
    </div>
  );
}

// Componente dinámico R3F (definido fuera para evitar recreación en render)
const Hero3D = dynamic(
  () => import("./HeroDevice3DInner").then(m => m.HeroDevice3DInner),
  { ssr: false, loading: () => <HeroDeviceFallback /> }
);

// Wrapper con lazy-load + prefers-reduced-motion
export default function HeroDevice3D() {
  const [show3D, setShow3D] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (prefersReduced) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Defer setState to avoid synchronous unmount during render
          requestAnimationFrame(() => {
            setShow3D(true);
            observer.disconnect();
          });
        }
      },
      { rootMargin: "100px" }
    );
    const el = document.getElementById("hero-device-3d");
    if (el) {
      // Check if already in viewport before observing
      const rect = el.getBoundingClientRect();
      const inViewport = rect.top < window.innerHeight && rect.bottom > 0;
      if (inViewport) {
        requestAnimationFrame(() => setShow3D(true));
      } else {
        observer.observe(el);
      }
    }
    return () => observer.disconnect();
  }, [prefersReduced]);

  return (
    <div id="hero-device-3d" className="relative w-full max-w-xs mx-auto aspect-[9/19] hidden lg:block">
      {prefersReduced ? (
        <HeroDeviceFallback />
      ) : show3D ? (
        <Hero3D />
      ) : (
        <HeroDeviceFallback className="opacity-50 transition-opacity duration-500" />
      )}
    </div>
  );
}