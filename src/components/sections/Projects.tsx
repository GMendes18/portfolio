"use client";

import type { PropsWithChildren } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import {
  ExternalLink,
  ChartLine,
  Brain,
  Sparkles,
  BookOpen,
  CalendarDays,
  Trophy,
  MessageCircle,
  ListChecks,
  Target,
  Zap,
  Dumbbell,
  type LucideIcon,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

type ProjectPreview = {
  image: string;
  imageAlt: string;
};

type Project = ProjectPreview & {
  title: string;
  subtitle?: string;
  description?: string;
  features?: { icon: LucideIcon; text: string }[];
  tech?: string[];
};

const gazenith = {
  title: "Gazenith",
  subtitle: "Aplicativo de hábitos e metas com progressão de RPG",
  description:
    "Desenvolvi um sistema de progressão que transforma hábitos, missões e metas em XP e libera roupas e efeitos por rank. Criei também o módulo Corpo para acompanhar treinos, alimentação e progresso.",
  screens: [
    {
      image: "/projects/gazenith-personagem.webp",
      imageAlt: "Editor de personagem com retratos em estilo anime e opções de roupa, aura, moldura e efeito",
      label: "Personalização do personagem",
    },
    {
      image: "/projects/gazenith-treino.webp",
      imageAlt: "Tela de treino com plano semanal, exercícios e registro de séries",
      label: "Módulo Corpo",
    },
  ],
  features: [
    { icon: ListChecks, text: "Hábitos e rotinas" },
    { icon: Target, text: "Missões e metas" },
    { icon: Zap, text: "XP, níveis e ranks" },
    { icon: Dumbbell, text: "Treinos e progresso" },
  ],
  tech: ["Next.js", "TypeScript", "Supabase", "Framer Motion"],
  demoUrl: "https://solo-leveling-pwa-nine.vercel.app/",
};

const clubeCertoFeatures = [
  {
    label: "Gamificação",
    contribution: "Implementei a abertura da caixa surpresa e a revelação do prêmio.",
    image: "/projects/clube-certo-caixa-surpresa.webp",
    imageAlt: "Abertura da caixa surpresa e tela de revelação de 150 pontos",
  },
  {
    label: "Programa de pontos",
    contribution: "Redesenhei a carteira e os fluxos de resgate por Pix, bolsões e transferência.",
    image: "/projects/clube-certo-carteira-pontos.webp",
    imageAlt: "Carteira do programa de pontos com saldo, resgate via Pix e atalhos para extrato, bolsões e transferências",
  },
  {
    label: "Sorteios",
    contribution: "Implementei o sorteio simples e a exibição dos números da sorte.",
    image: "/projects/clube-certo-sorteios.webp",
    imageAlt: "Campanha de sorteio e bilhetes com um número premiado de exemplo",
  },
  {
    label: "Retrospectiva de benefícios",
    contribution: "Automatizei a geração de um vídeo por empresa com os dados de economia e uso de benefícios.",
    image: "/projects/clube-certo-retrospectiva.webp",
    imageAlt: "Quadros de um vídeo anual personalizado com economia mensal e uso de benefícios",
  },
];

const cenaFrames = [
  {
    label: "A origem do réveillon",
    image: "/projects/cena-em-codigo-reveillon.webp",
    imageAlt: "Dois personagens com roupas de época em um salão ilustrado",
  },
  {
    label: "De onde vem o palmito",
    image: "/projects/cena-em-codigo-palmito.webp",
    imageAlt: "Personagem apresenta uma palmeira em uma paisagem da Mata Atlântica",
  },
  {
    label: "As cores do Natal",
    image: "/projects/cena-em-codigo-natal.webp",
    imageAlt: "Personagens em um salão decorado para o Natal, com árvore e lareira",
  },
];

const medboard: Project = {
  title: "MedBoard",
  subtitle: "Plataforma de residência médica",
  description:
    "Em desenvolvimento, com ambientes para professores e alunos. Professores gerenciam simulados e cronogramas, e alunos acompanham seu desempenho e progresso.",
  image: "/projects/medboard.png",
  imageAlt: "Painel da plataforma MedBoard para residência médica",
  features: [
    { icon: CalendarDays, text: "Cronogramas personalizados" },
    { icon: BookOpen, text: "Banco de simulados" },
    { icon: ChartLine, text: "Gráficos de desempenho" },
    { icon: Trophy, text: "Sistema de conquistas" },
    { icon: MessageCircle, text: "Chat com professor" },
    { icon: Brain, text: "Acompanhamento inteligente" },
  ],
  tech: ["Nuxt 3", "Vue 3", "NestJS", "Prisma", "Supabase", "PostgreSQL", "Pinia", "PrimeVue 4"],
};

// React Bits Animated Content, adapted to the existing Framer Motion runtime.
function ProjectReveal({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={reduceMotion ? undefined : { y: [8, 0] }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
    >
      {children}
    </motion.div>
  );
}

function ProjectTechnologies({ technologies }: { technologies: string[] }) {
  return (
    <ul aria-label="Tecnologias" className="flex flex-wrap gap-1.5">
      {technologies.map((technology) => (
        <li key={technology} className="rounded-md bg-bg-secondary px-2 py-0.5 text-xs text-text-muted">
          {technology}
        </li>
      ))}
    </ul>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-border-glass bg-bg-glass backdrop-blur-[16px] md:grid md:grid-cols-2 md:items-center">
      <div className="relative aspect-video overflow-hidden bg-bg-tertiary">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 1152px) 540px, (min-width: 768px) 50vw, 100vw"
          className="object-cover object-top"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="mb-1 font-heading text-lg font-bold text-text-primary">
          {project.title}
        </h3>
        {project.subtitle && (
          <p className="mb-3 text-xs text-text-muted">{project.subtitle}</p>
        )}
        {project.description && (
          <p className="mb-4 flex-1 text-sm text-text-secondary">
            {project.description}
          </p>
        )}

        {project.features && (
          <ul className="mb-4 grid grid-cols-2 gap-2">
            {project.features.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-1.5 text-xs text-text-muted">
                <Icon size={12} className="shrink-0 text-accent" aria-hidden="true" />
                {text}
              </li>
            ))}
          </ul>
        )}
        {project.tech && <ProjectTechnologies technologies={project.tech} />}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section id="projetos" className="relative scroll-mt-12 bg-bg-secondary py-16 sm:scroll-mt-4 sm:py-24">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border-glass to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="Projetos"
          subtitle="Veja alguns dos trabalhos que desenvolvi"
          animate={false}
        />

        <div>
          <ProjectReveal className="mb-8">
            <article aria-labelledby="gazenith-title" className="overflow-hidden rounded-2xl border border-border-glass bg-bg-glass backdrop-blur-[16px] lg:grid lg:grid-cols-2">
              <div className="self-center p-6 sm:p-8 lg:p-10">
                <div className="mb-3 flex items-center gap-2 text-sm font-medium text-accent">
                  <Sparkles size={14} aria-hidden="true" />
                  Projeto em destaque
                </div>
                <h3 id="gazenith-title" className="mb-1 font-heading text-3xl font-bold text-text-primary">
                  {gazenith.title}
                </h3>
                <p className="mb-4 text-sm text-text-muted">{gazenith.subtitle}</p>
                <p className="mb-6 leading-relaxed text-text-secondary">
                  {gazenith.description}
                </p>
                <ul className="mb-6 grid grid-cols-2 gap-x-3 gap-y-2">
                  {gazenith.features.map(({ icon: Icon, text }) => (
                    <li key={text} className="flex items-center gap-2 text-sm text-text-secondary">
                      <Icon size={14} className="shrink-0 text-accent" aria-hidden="true" />
                      {text}
                    </li>
                  ))}
                </ul>
                <ProjectTechnologies technologies={gazenith.tech} />
                <a
                  href={gazenith.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-11 touch-manipulation items-center gap-2 rounded-xl bg-accent px-4 py-2 text-sm font-medium text-bg-primary transition-colors duration-150 hover:bg-accent-hover active:bg-accent-hover"
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  Abrir Gazenith
                </a>
              </div>

              <div className="border-t border-border-glass bg-bg-tertiary px-4 py-5 sm:px-6 lg:border-l lg:border-t-0">
                <div className="mx-auto grid max-w-[430px] grid-cols-2 gap-3 sm:gap-4">
                  {gazenith.screens.map(({ image, imageAlt, label }) => (
                    <figure key={image} className="min-w-0">
                      <Image
                        src={image}
                        alt={imageAlt}
                        width={390}
                        height={800}
                        sizes="(min-width: 540px) 207px, calc((100vw - 94px) / 2)"
                        className="h-auto w-full rounded-lg border border-border-glass"
                      />
                      <figcaption className="mt-2 text-center text-xs text-text-secondary">
                        {label}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            </article>
          </ProjectReveal>

          <div className="space-y-6">
            <article aria-labelledby="clube-certo-title" className="rounded-2xl border border-border-glass bg-bg-glass p-5 sm:p-6">
              <h3 id="clube-certo-title" className="mb-5 font-heading text-xl font-bold text-text-primary">Clube Certo</h3>
              <div className="grid gap-5 sm:grid-cols-2">
                {clubeCertoFeatures.map(({ image, imageAlt, label, contribution }) => (
                  <figure key={image} className="min-w-0">
                    <div className="relative aspect-video overflow-hidden rounded-lg border border-border-glass bg-bg-tertiary">
                      <Image
                        src={image}
                        alt={imageAlt}
                        fill
                        sizes="(min-width: 1152px) 516px, (min-width: 640px) calc((100vw - 118px) / 2), calc(100vw - 90px)"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="mt-3 space-y-1 text-sm">
                      <p className="font-medium text-text-primary">{label}</p>
                      <p className="text-text-secondary">{contribution}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
              <p className="mt-4 text-xs text-text-muted">Capturas com dados de demonstração</p>
            </article>

            <article aria-labelledby="cena-title" className="grid overflow-hidden rounded-2xl border border-border-glass bg-bg-glass md:grid-cols-[minmax(0,1fr)_minmax(0,1.55fr)]">
              <div className="self-center p-6 sm:p-8">
                <h3 id="cena-title" className="mb-2 font-heading text-xl font-bold text-text-primary">Cena em Código</h3>
                <p className="mb-4 text-sm leading-relaxed text-text-secondary">
                  Montei um fluxo de produção com agentes de IA no OpenBot. Ele reúne roteiro, criação de personagens, narração e renderização de vídeos explicativos.
                </p>
                <ProjectTechnologies technologies={["Python", "JavaScript", "Canvas", "FFmpeg"]} />
              </div>
              <div className="grid grid-cols-3 gap-2 border-t border-border-glass bg-bg-tertiary p-4 sm:gap-3 sm:p-6 md:border-l md:border-t-0">
                {cenaFrames.map(({ image, imageAlt, label }) => (
                  <figure key={image} className="min-w-0">
                    <Image
                      src={image}
                      alt={imageAlt}
                      width={450}
                      height={800}
                      sizes="(min-width: 1152px) 199px, (min-width: 768px) 19vw, 28vw"
                      className="h-auto w-full rounded-lg border border-border-glass"
                    />
                    <figcaption className="mt-2 text-xs text-text-secondary">{label}</figcaption>
                  </figure>
                ))}
              </div>
            </article>

            <ProjectCard project={medboard} />
          </div>

          <div className="mt-6 flex flex-wrap gap-x-2 rounded-xl border border-border-glass bg-bg-glass px-4 py-3 text-sm">
            <span className="font-medium text-text-primary">AI Setup</span>
            <span className="text-text-muted">
              Skills e fluxos de automação para Codex e Claude Code
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
