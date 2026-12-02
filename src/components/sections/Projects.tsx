"use client";

import { useId, useState, type PropsWithChildren } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import {
  ExternalLink,
  ChartLine,
  Brain,
  Sparkles,
  Users,
  GraduationCap,
  BookOpen,
  CalendarDays,
  Trophy,
  MessageCircle,
  ListChecks,
  Target,
  Zap,
  type LucideIcon,
} from "lucide-react";
import SpotlightCard from "@/components/ui/SpotlightCard";
import SectionHeading from "@/components/ui/SectionHeading";

const medboard = {
  title: "MedBoard",
  subtitle: "Plataforma de Residência Médica",
  description:
    "Dashboard completo para estudantes de residência médica com dois ambientes distintos: professor e aluno. Professores gerenciam tudo — simulados, cronogramas e desempenho. Alunos evoluem com tracking inteligente.",
  image: "/projects/medboard.png",
  environments: [
    { icon: GraduationCap, label: "Ambiente Professor" },
    { icon: Users, label: "Ambiente Aluno" },
  ],
  features: [
    { icon: CalendarDays, text: "Cronogramas personalizados" },
    { icon: BookOpen, text: "Banco de simulados" },
    { icon: ChartLine, text: "Gráficos de desempenho" },
    { icon: Trophy, text: "Sistema de conquistas" },
    { icon: MessageCircle, text: "Chat com professor" },
    { icon: Brain, text: "Tracking inteligente" },
  ],
  tech: [
    { label: "Nuxt 3", color: "text-emerald-400 bg-emerald-400/10" },
    { label: "Vue 3", color: "text-green-400 bg-green-400/10" },
    { label: "NestJS", color: "text-red-400 bg-red-400/10" },
    { label: "Prisma", color: "text-sky-400 bg-sky-400/10" },
    { label: "Supabase", color: "text-emerald-400 bg-emerald-400/10" },
    { label: "PostgreSQL", color: "text-blue-400 bg-blue-400/10" },
    { label: "Pinia", color: "text-yellow-400 bg-yellow-400/10" },
    { label: "PrimeVue 4", color: "text-violet-400 bg-violet-400/10" },
  ],
};

type ProjectPreview = {
  image: string;
  imageAlt: string;
};

type ProjectCase = ProjectPreview & {
  label: string;
  title: string;
  description: string;
};

type Project = ProjectPreview & {
  title: string;
  subtitle?: string;
  description?: string;
  features?: { icon: LucideIcon; text: string }[];
  tech?: string[];
  demoUrl?: string;
  wide?: boolean;
  cases?: ProjectCase[];
};

const clubeCertoCases = [
  {
    label: "Pontos",
    title: "Programa de pontos",
    description:
      "Saldo, extrato, resgate por voucher e acompanhamento dos bolsões.",
    image: "/projects/clube-certo-pontos.webp",
    imageAlt: "Catálogo de recompensas com opções de vale-presente e custos em pontos",
  },
  {
    label: "Gamificação",
    title: "Gamificação de campanhas",
    description:
      "Caixa surpresa, roleta e raspadinha com revelação de prêmios e histórico de recompensas.",
    image: "/projects/clube-certo-lootbox.webp",
    imageAlt: "Caixa surpresa aberta, com tampa suspensa, estrelas e um feixe de luz azul",
  },
  {
    label: "Sorteios",
    title: "Sorteios",
    description:
      "Participação em campanhas, consulta aos números da sorte e acompanhamento dos resultados.",
    image: "/projects/clube-certo-sorteios.webp",
    imageAlt: "Campanha de sorteio e bilhetes com um número premiado de exemplo",
  },
  {
    label: "Retrospectiva",
    title: "Retrospectiva de benefícios",
    description:
      "Vídeo personalizado por empresa que apresenta a economia e o uso de benefícios ao longo do ano.",
    image: "/projects/clube-certo-retrospectiva.webp",
    imageAlt: "Quadros da retrospectiva anual com gráfico de economia e total de benefícios usados",
  },
];

const projects: Project[] = [
  {
    title: "Gazenith",
    subtitle: "Aplicativo de hábitos e metas em desenvolvimento",
    description:
      "Transforma a rotina em um RPG. Cada hábito concluído e missão cumprida ajuda o usuário a ganhar XP e avançar de nível.",
    image: "/projects/gazenith.webp",
    imageAlt: "Telas do Gazenith com o painel de XP e a montagem de rotina",
    features: [
      { icon: ListChecks, text: "Hábitos e rotinas" },
      { icon: Target, text: "Missões e metas" },
      { icon: Zap, text: "XP e níveis" },
      { icon: Trophy, text: "Ranks e emblemas" },
    ],
    tech: ["Next.js", "TypeScript", "Supabase", "Framer Motion"],
    demoUrl: "https://solo-leveling-pwa-nine.vercel.app/",
  },
  {
    title: "Clube Certo",
    subtitle: "Plataforma de benefícios",
    image: clubeCertoCases[0].image,
    imageAlt: clubeCertoCases[0].imageAlt,
    cases: clubeCertoCases,
  },
  {
    title: "Cena em Código",
    subtitle: "Produção de vídeos animados",
    description:
      "Ferramenta que transforma roteiros em vídeos explicativos. O fluxo reúne arte, animação programática e exportação em MP4.",
    image: "/projects/cena-em-codigo-el-nino.webp",
    imageAlt: "Cientista ilustrado diante de uma lousa que explica a relação entre mar e vento no El Niño",
    tech: ["Python", "JavaScript", "Canvas", "FFmpeg"],
    wide: true,
  },
];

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
      whileInView={reduceMotion ? undefined : { opacity: [0.72, 1], y: [14, 0] }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: [0.2, 0.75, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

// A single diagonal sweep inspired by React Bits Glare Hover.
const coverGlare = [
  "motion-safe:after:pointer-events-none motion-safe:after:absolute motion-safe:after:inset-0 motion-safe:after:z-10",
  "motion-safe:after:bg-[linear-gradient(112deg,transparent_34%,rgba(255,255,255,0.14)_50%,transparent_66%)]",
  "motion-safe:after:-translate-x-full motion-safe:hover:after:translate-x-full motion-safe:after:transition-transform motion-safe:after:duration-700",
].join(" ");

function ProjectCard({ project }: { project: Project }) {
  const [selectedCase, setSelectedCase] = useState(0);
  const caseId = useId();
  const activeCase = project.cases?.[selectedCase];
  const preview = activeCase ?? project;

  return (
    <SpotlightCard
      className="h-full rounded-2xl border border-border-glass bg-bg-glass backdrop-blur-[16px]"
      spotlightColor="rgba(34, 197, 94, 0.15)"
    >
      <div
        className={`flex h-full flex-col ${project.wide ? "md:grid md:grid-cols-2 md:items-center" : ""}`}
      >
        <div className={`relative aspect-video overflow-hidden bg-bg-tertiary ${coverGlare}`}>
          <Image
            src={preview.image}
            alt={preview.imageAlt}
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

          {project.cases && activeCase && (
            <>
              <div
                role="group"
                aria-label="Cases do Clube Certo"
                className="mb-4 grid grid-cols-2 gap-2 lg:flex lg:flex-wrap"
              >
                {project.cases.map(({ label }, index) => (
                  <button
                    key={label}
                    type="button"
                    aria-pressed={index === selectedCase}
                    aria-controls={caseId}
                    onClick={() => setSelectedCase(index)}
                    className="min-h-11 cursor-pointer rounded-lg border border-border-glass bg-bg-secondary px-2.5 text-xs font-medium text-text-secondary transition-colors hover:border-accent aria-pressed:border-accent/40 aria-pressed:bg-accent/10 aria-pressed:text-accent"
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div id={caseId} aria-live="polite" className="flex-1 text-sm">
                <h4 className="mb-1 font-medium text-text-primary">
                  {activeCase.title}
                </h4>
                <p className="text-text-secondary">{activeCase.description}</p>
              </div>
              <p className="mt-3 text-xs text-text-muted">Capturas com dados de demonstração</p>
            </>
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
          {project.tech && (
            <ul aria-label="Tecnologias" className="flex flex-wrap gap-1.5">
              {project.tech.map((technology) => (
                <li key={technology} className="rounded-md bg-bg-secondary px-2 py-0.5 text-xs text-text-muted">
                  {technology}
                </li>
              ))}
            </ul>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-2 self-start rounded-xl bg-accent px-4 py-2 text-sm font-medium text-bg-primary transition-colors hover:bg-accent-hover"
            >
              <ExternalLink size={14} aria-hidden="true" />
              Abrir Gazenith
            </a>
          )}
        </div>
      </div>
    </SpotlightCard>
  );
}

export default function Projects() {
  return (
    <section id="projetos" className="py-24 bg-bg-secondary relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border-glass to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="Projetos"
          subtitle="Veja alguns dos trabalhos que desenvolvi"
        />

        <div>
          {/* MedBoard — Featured Project */}
          <ProjectReveal className="mb-8">
            <div className="rounded-2xl border border-border-glass bg-bg-glass backdrop-blur-[16px] overflow-hidden">
              <div className="grid lg:grid-cols-2">
                {/* Screenshot */}
                <div className={`relative aspect-video lg:aspect-auto lg:min-h-[480px] bg-gradient-to-br from-[#0a1628] to-[#0f2040] overflow-hidden ${coverGlare}`}>
                  <Image
                    src={medboard.image}
                    alt="MedBoard — Plataforma de Residência Médica"
                    fill
                    className="object-cover object-top"
                  />
                  {/* Dark overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-bg-glass/60 hidden lg:block" />

                  {/* Dual environment badges over image */}
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                    {medboard.environments.map(({ icon: Icon, label }) => (
                      <div
                        key={label}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-sm border border-white/10 text-xs text-white font-medium"
                      >
                        <Icon size={12} className="text-accent" />
                        {label}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Info Panel with Spotlight */}
                <SpotlightCard
                  className="h-full"
                  spotlightColor="rgba(34, 197, 94, 0.12)"
                >
                  <div className="p-8 h-full flex flex-col justify-between">
                    <div>
                      {/* Badge */}
                      <div className="flex items-center gap-2 text-accent text-sm font-medium mb-3">
                        <Sparkles size={14} aria-hidden="true" />
                        <span>Projeto em destaque</span>
                      </div>

                      <h3
                        className="text-2xl font-bold text-text-primary mb-1"
                        style={{ fontFamily: "var(--font-space-grotesk)" }}
                      >
                        {medboard.title}
                      </h3>
                      <p className="text-text-muted text-sm mb-4">
                        {medboard.subtitle}
                      </p>
                      <p className="text-text-secondary mb-6 leading-relaxed">
                        {medboard.description}
                      </p>

                      {/* Features grid */}
                      <div className="grid grid-cols-2 gap-2 mb-6">
                        {medboard.features.map((feature) => (
                          <div
                            key={feature.text}
                            className="flex items-center gap-2 text-sm text-text-muted"
                          >
                            <feature.icon
                              size={14}
                              className="text-accent shrink-0"
                            />
                            <span>{feature.text}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Tech stack */}
                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-6">
                        {medboard.tech.map((t) => (
                          <span
                            key={t.label}
                            className={`px-2.5 py-1 text-xs rounded-md font-medium ${t.color}`}
                          >
                            {t.label}
                          </span>
                        ))}
                      </div>

                      <div className="text-sm text-text-muted italic">
                        Projeto em desenvolvimento ativo
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            </div>
          </ProjectReveal>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project) => (
              <ProjectReveal
                key={project.title}
                className={project.wide ? "md:col-span-2" : undefined}
              >
                <ProjectCard project={project} />
              </ProjectReveal>
            ))}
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
