"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { href: "#inicio", label: "Início" },
  { href: "#projetos", label: "Projetos" },
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#contato", label: "Contato" },
];

const navLinkClass =
  "text-text-secondary transition-colors duration-150 hover:text-accent focus-visible:text-accent active:text-accent";

const contactLinkClass =
  "min-h-11 items-center justify-center rounded-xl bg-accent px-5 py-2.5 font-medium text-bg-primary transition-colors duration-150 hover:bg-accent-hover active:bg-accent-hover";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      aria-label="Navegação principal"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isMobileMenuOpen) {
          setIsMobileMenuOpen(false);
          menuButton.current?.focus();
        }
      }}
      className={`
        fixed top-4 left-4 right-4 z-50 rounded-2xl border
        transition-colors duration-150
        ${
          isScrolled || isMobileMenuOpen
            ? "border-border-glass bg-bg-secondary/95 shadow-lg backdrop-blur-[16px]"
            : "border-transparent bg-transparent"
        }
      `}
    >
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#inicio"
            className="text-xl font-bold cursor-pointer"
            style={{ fontFamily: "var(--font-space-grotesk)" }}
          >
            <span className="text-accent">&lt;</span>
            <span className="text-text-primary">GM</span>
            <span className="text-accent">/&gt;</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={navLinkClass}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Button - Desktop */}
          <a
            href="#contato"
            className={`hidden md:inline-flex ${contactLinkClass}`}
          >
            Fale Comigo
          </a>

          {/* Mobile Menu Button */}
          <button
            ref={menuButton}
            type="button"
            onClick={() => setIsMobileMenuOpen((open) => !open)}
            className="grid size-11 touch-manipulation cursor-pointer place-items-center rounded-lg text-text-primary transition-colors duration-150 hover:text-accent active:bg-bg-glass-hover active:text-accent md:hidden"
            aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMobileMenuOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          id="mobile-navigation"
          hidden={!isMobileMenuOpen}
          className="mt-3 max-h-[calc(100dvh-7rem)] overflow-y-auto border-t border-border-glass px-1 pt-2 pb-1 md:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex min-h-11 items-center rounded-lg px-2 ${navLinkClass}`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contato"
            onClick={() => setIsMobileMenuOpen(false)}
            className={`mt-2 flex ${contactLinkClass}`}
          >
            Fale Comigo
          </a>
        </div>
      </div>
    </nav>
  );
}
