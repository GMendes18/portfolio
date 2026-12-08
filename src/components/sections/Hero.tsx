import Image from "next/image";
import { Github, Linkedin, Mail } from "lucide-react";

const socialLinks = [
  { icon: Github, href: "https://github.com/GMendes18", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/gabriel-mendes18", label: "LinkedIn" },
  { icon: Mail, href: "mailto:gabri.mevial@gmail.com", label: "Email" },
];

const actionClass =
  "inline-flex min-h-11 touch-manipulation items-center justify-center rounded-xl px-5 py-2.5 text-sm font-medium transition-colors sm:text-base";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden pt-28 pb-12 max-[359px]:pt-24 sm:pt-32 sm:pb-16 lg:flex lg:min-h-[min(45rem,85svh)] lg:items-center"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-bg-primary via-bg-primary to-bg-secondary" />
      <div className="absolute top-1/4 left-10 h-72 w-72 rounded-full bg-accent/5 blur-3xl" />
      <div className="absolute right-10 bottom-1/4 h-96 w-96 rounded-full bg-accent-secondary/5 blur-3xl" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-6 lg:flex-row lg:justify-center lg:gap-16">
        <div className="relative shrink-0">
          <div className="relative size-28 overflow-hidden rounded-full border-4 border-accent/20 max-[359px]:size-24 sm:size-40 lg:size-64">
            <Image
              src="/profile.jpg"
              alt="Gabriel Mendes"
              fill
              priority
              sizes="(min-width: 1024px) 256px, (min-width: 640px) 160px, (min-width: 360px) 112px, 96px"
              className="object-cover"
            />
          </div>
          <div className="absolute -right-3 bottom-0 flex items-center gap-2 rounded-full border border-border-glass bg-bg-secondary/90 px-2.5 py-1 sm:right-0 lg:bottom-4">
            <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
            <span className="text-xs text-text-secondary">Disponível</span>
          </div>
        </div>

        <div className="min-w-0 max-w-xl text-center lg:text-left">
          <h1 className="mb-2 text-balance font-heading text-[clamp(1.875rem,9.25vw,2.25rem)] font-bold sm:text-5xl lg:text-6xl">
            Gabriel Mendes
          </h1>
          <p className="mb-4 font-heading text-lg text-text-muted sm:text-2xl">
            Desenvolvedor full-stack
          </p>
          <p className="mb-6 text-pretty leading-relaxed text-text-secondary sm:text-lg">
            Desenvolvo software e implanto{" "}
            <span className="font-medium text-accent">equipes de agentes de IA</span>{" "}
            para integrar sistemas e automatizar o trabalho da sua empresa.
          </p>

          <div className="mb-5 flex flex-wrap justify-center gap-3 lg:justify-start">
            <a
              href="#projetos"
              className={`${actionClass} bg-accent text-bg-primary hover:bg-accent-hover active:bg-accent-hover`}
            >
              Ver projetos
            </a>
            <a
              href="#contato"
              className={`${actionClass} border border-accent/60 text-accent hover:bg-accent/10 active:bg-accent/10`}
            >
              Fale comigo
            </a>
          </div>

          <div className="flex justify-center gap-3 lg:justify-start">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="inline-flex size-11 touch-manipulation items-center justify-center rounded-xl border border-border-glass bg-bg-glass text-text-muted transition-colors hover:border-accent/50 hover:text-accent active:bg-bg-glass-hover"
              >
                <Icon size={19} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
