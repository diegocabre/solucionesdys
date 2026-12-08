"use client";

import { Menu, X, ChevronDown } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);
  const closeDropdown = () => setIsDropdownOpen(false);
  const closeAll = () => {
    setIsOpen(false);
    setIsDropdownOpen(false);
  };

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        closeDropdown();
      }
    }
    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isDropdownOpen]);

  // Servicios principales: siempre visibles
  const MAIN_LINKS = [
    { label: "Diseño web", href: "/webs" },
    { label: "Restaurantes", href: "/restaurantes" },
    { label: "Cabañas", href: "/cabanas" },
    { label: "Agentes IA", href: "/agentes" },
  ];

  // Dropdown "Más": utilidades y recursos
  const MORE_LINKS = [
    { label: "Aprende IA", href: "/aprende-ia" },
    {
      label: "Comunidad",
      href: "/comunidad",
      children: [
        { label: "Farmacias de turno Puerto Varas", href: "/comunidad/farmacias-de-turno" },
        { label: "Directorio de negocios locales", href: "/comunidad/directorio" },
        { label: "Inscribir mi negocio", href: "/comunidad/directorio/inscribir" },
      ],
    },
  ];

  // Cotizar es la acción principal del sitio: va aparte, como botón verde.
  const CTA = { label: "Cotizar mi proyecto", href: "/contacto" };

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname?.startsWith(href));
  const isDropdownActive = (links: typeof MORE_LINKS) =>
    links.some((l) => isActive(l.href) || (l.children && l.children.some((c) => isActive(c.href))));

  return (
    <nav className="fixed w-full bg-dys-bg border-b border-dys-border z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Wordmark DyS.: nunca bajo 80 px de ancho (regla del kit de marca). */}
          {/* SVG en línea (mismo trazo que dys-logo-para-fondo-oscuro.svg) para poder animarlo con CSS. */}
          <Link href="/" className="logo-vivo flex items-center shrink-0" aria-label="Soluciones DyS, ir al inicio">
            <svg viewBox="216 334 770 434" className="w-24 h-auto" aria-hidden="true">
              <g fill="none" strokeWidth="46" strokeLinecap="round" strokeLinejoin="round">
                <path pathLength={1} d="M262 380 V650 H335 A135 135 0 0 0 335 380 Z" stroke="#34D399" />
                <path pathLength={1} d="M545 500 L603 640" stroke="#F6F1E7" />
                <path pathLength={1} d="M661 500 L573 722" stroke="#F6F1E7" />
                <path pathLength={1} d="M860 430 C830 380 740 385 735 440 C730 500 860 510 865 585 C870 650 770 665 735 610" stroke="#4C9AFF" />
                <circle cx="930" cy="639" r="34" fill="#FFD60A" />
              </g>
            </svg>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden xl:flex items-center gap-1">
            {/* Enlaces principales */}
            {MAIN_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`px-3 py-2 text-[15px] font-medium whitespace-nowrap underline-offset-8 decoration-2 transition-colors ${
                  isActive(link.href) ? "text-dys-primary underline" : "text-dys-text hover:text-dys-primary"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* Dropdown "Más" */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={toggleDropdown}
                aria-expanded={isDropdownOpen}
                aria-haspopup="true"
                aria-label={isDropdownOpen ? "Cerrar menú adicional" : "Abrir menú adicional"}
                className={`px-3 py-2 text-[15px] font-medium whitespace-nowrap underline-offset-8 decoration-2 transition-colors flex items-center gap-1.5 ${
                  isDropdownActive(MORE_LINKS) || isDropdownOpen
                    ? "text-dys-primary underline"
                    : "text-dys-text hover:text-dys-primary"
                }`}
              >
                Más
                <ChevronDown
                  size={16}
                  className={`transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>

              {isDropdownOpen && (
                <div
                  className="absolute right-0 top-full mt-1.5 min-w-[200px] bg-dys-bg border border-dys-border rounded-lg shadow-lg overflow-hidden z-50 animate-in fade-in-0 zoom-in-95 duration-150"
                  role="menu"
                >
                  {MORE_LINKS.map((group) => (
                    <div key={group.label} className="border-b border-dys-border/30 last:border-0">
                      <Link
                        href={group.href}
                        onClick={closeDropdown}
                        aria-current={isActive(group.href) ? "page" : undefined}
                        role="menuitem"
                        className={`block px-4 py-3 text-[15px] font-medium transition-colors ${
                          isActive(group.href)
                            ? "text-dys-primary bg-dys-text/5"
                            : "text-dys-text hover:text-dys-primary hover:bg-dys-text/5"
                        }`}
                      >
                        {group.label}
                      </Link>
                      {group.children && (
                        <div className="px-2 py-2 space-y-1 bg-dys-surface/50">
                          {group.children.map((child) => (
                            <Link
                              key={child.label}
                              href={child.href}
                              onClick={closeAll}
                              aria-current={isActive(child.href) ? "page" : undefined}
                              role="menuitem"
                              className={`block px-3 py-2 text-[14px] font-medium rounded transition-colors ${
                                isActive(child.href)
                                  ? "text-dys-primary bg-dys-text/5"
                                  : "text-dys-text hover:text-dys-primary hover:bg-dys-text/5"
                              }`}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* CTA */}
            <Link
              href={CTA.href}
              aria-current={isActive(CTA.href) ? "page" : undefined}
              className="ml-4 inline-flex h-10 items-center rounded-lg bg-dys-primary px-4 text-[15px] font-semibold text-dys-on-primary transition-colors hover:bg-dys-primary/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-dys-primary focus-visible:ring-offset-2"
            >
              {CTA.label}
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex xl:hidden items-center gap-4">
            <button
              onClick={toggleMenu}
              aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
              aria-expanded={isOpen}
              className="p-2.5 text-dys-text hover:bg-dys-text/10 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-dys-primary"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="entrada-menu xl:hidden border-t border-dys-border overflow-hidden bg-dys-bg">
          <div className="flex flex-col px-4 pt-2 pb-6 space-y-1">
            {/* Enlaces principales */}
            {MAIN_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={closeAll}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`px-3 py-3 text-lg font-medium rounded-md transition-colors ${
                  isActive(link.href)
                    ? "text-dys-primary"
                    : "text-dys-text hover:text-dys-primary hover:bg-dys-text/10"
                }`}
              >
                {link.label}
              </Link>
            ))}

            {/* "Más" en móvil: acordeón */}
            <details className="group border-t border-dys-border/30 pt-2">
              <summary
                className={`flex items-center justify-between px-3 py-3 text-lg font-medium rounded-md transition-colors cursor-pointer list-none ${
                  isDropdownActive(MORE_LINKS) ? "text-dys-primary" : "text-dys-text hover:text-dys-primary hover:bg-dys-text/10"
                }`}
                aria-expanded={isDropdownOpen}
              >
                Más
                <ChevronDown
                  size={18}
                  className={`transition-transform shrink-0 ml-2 ${isDropdownOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </summary>
              <div className="pl-2 space-y-1 mt-1 animate-in fade-in-0 duration-150">
                {MORE_LINKS.map((group) => (
                  <div key={group.label} className="space-y-1">
                    <Link
                      href={group.href}
                      onClick={closeAll}
                      aria-current={isActive(group.href) ? "page" : undefined}
                      className={`block px-3 py-2.5 text-base font-medium rounded transition-colors ${
                        isActive(group.href)
                          ? "text-dys-primary bg-dys-text/5"
                          : "text-dys-text hover:text-dys-primary hover:bg-dys-text/5"
                      }`}
                    >
                      {group.label}
                    </Link>
                    {group.children && (
                      <div className="pl-4 space-y-0.5 pt-1 border-l border-dys-border/30">
                        {group.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={closeAll}
                            aria-current={isActive(child.href) ? "page" : undefined}
                            className={`block px-2 py-2 text-sm font-medium rounded transition-colors ${
                              isActive(child.href)
                                ? "text-dys-primary bg-dys-text/5"
                                : "text-dys-text hover:text-dys-primary hover:bg-dys-text/5"
                            }`}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </details>

            {/* CTA móvil */}
            <Link
              href={CTA.href}
              onClick={closeAll}
              className="mt-3 inline-flex h-12 items-center justify-center rounded-lg bg-dys-primary px-5 text-base font-semibold text-dys-on-primary transition-colors hover:bg-dys-primary/85"
            >
              {CTA.label}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}