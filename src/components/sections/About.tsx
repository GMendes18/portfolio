"use client";

import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { motion } from "framer-motion";
import { Bot, Code2, Rocket, Sparkles, Terminal, Workflow } from "lucide-react";

const tools = [
  { name: "Claude", label: "Código e análise", icon: Sparkles },
  { name: "Codex", label: "Código, testes e revisão", icon: Terminal },
  { name: "OpenBot", label: "Bots e fluxos de IA", icon: Bot },
];

const highlights = [
  {
    icon: Rocket,
    title: "Da ideia à produção",
    description:
      "Defino o escopo, construo a interface e o backend e acompanho testes e implantação.",
  },
  {
    icon: Workflow,
    title: "IA na operação da empresa",
    description:
      "Mapeio tarefas repetitivas e conecto ferramentas para automatizar triagem, relatórios e rotinas internas.",
  },
  {
    icon: Code2,
    title: "Bots de ponta a ponta",
    description:
      "Desenho o fluxo, conecto as fontes de informação e implanto bots para atendimento e suporte, inclusive no WhatsApp.",
  },
];

export default function About() {
  return (
    <section id="sobre" className="py-24 bg-bg-secondary relative">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border-glass to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          title="Sobre Mim"
          subtitle="Desenvolvimento full-stack, automação de processos e IA para empresas"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid lg:grid-cols-2 gap-12 items-start"
        >
          {/* Bio */}
          <motion.div variants={staggerItem}>
            <GlassCard hover={false} padding="lg">
              <p className="text-text-secondary text-lg leading-relaxed mb-6">
                Sou desenvolvedor full-stack. Crio{" "}
                <span className="text-text-primary font-medium">produtos digitais de ponta a ponta</span>,
                de sites e MVPs a sistemas de gestão, portais, APIs e integrações.
              </p>
              <p className="text-text-secondary text-lg leading-relaxed mb-6">
                Também <span className="text-accent font-medium">implemento IA em empresas</span>.
                Automatizo processos, integro sistemas existentes e desenvolvo bots para
                atender clientes pelo WhatsApp, consultar informações e encaminhar
                conversas para a equipe quando necessário.
              </p>
              <p className="text-text-secondary text-lg leading-relaxed">
                Uso <span className="text-text-primary font-medium">Claude e Codex</span>{" "}
                no desenvolvimento e na revisão de código, e{" "}
                <span className="text-text-primary font-medium">OpenBot</span>{" "}
                para construir fluxos com bots. Trabalho com React, Next.js,
                Node.js, TypeScript, PostgreSQL e MySQL.
              </p>
            </GlassCard>

            <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-4">
              {tools.map(({ name, label, icon: Icon }) => (
                <GlassCard
                  key={name}
                  padding="sm"
                  hover={false}
                  className="text-center"
                >
                  <Icon
                    className="w-6 h-6 text-accent mx-auto mb-2"
                    aria-hidden="true"
                  />
                  <p
                    className="text-sm font-bold text-text-primary sm:text-xl"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {name}
                  </p>
                  <p className="text-xs text-text-muted">{label}</p>
                </GlassCard>
              ))}
            </div>
          </motion.div>

          {/* Highlights */}
          <motion.div variants={staggerItem} className="space-y-4">
            {highlights.map((item) => (
              <GlassCard key={item.title} className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-accent/10 text-accent shrink-0">
                  <item.icon size={24} aria-hidden="true" />
                </div>
                <div>
                  <h3
                    className="text-lg font-semibold text-text-primary mb-1"
                    style={{ fontFamily: "var(--font-space-grotesk)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-text-muted">{item.description}</p>
                </div>
              </GlassCard>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
