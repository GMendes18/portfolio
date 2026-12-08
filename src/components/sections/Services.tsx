"use client";

import { motion } from "framer-motion";
import {
  Bot,
  BrainCircuit,
  LayoutDashboard,
  Rocket,
  Workflow,
  Wrench,
} from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import SectionHeading from "@/components/ui/SectionHeading";
import { staggerContainer, staggerItem } from "@/lib/animations";

const services = [
  {
    icon: Workflow,
    title: "Automação de processos",
    description:
      "Transformo tarefas manuais em fluxos conectados. Integro formulários, planilhas, CRMs e APIs para encaminhar leads, sincronizar dados e disparar notificações.",
    features: ["Integrações", "CRMs", "Relatórios", "Notificações"],
  },
  {
    icon: Bot,
    title: "Equipes de agentes de IA",
    description:
      "Implanto equipes de agentes de IA que trabalham em conjunto, integram os sistemas da empresa e automatizam tarefas de ponta a ponta. Podem atender no WhatsApp, corrigir bugs, produzir conteúdo e apoiar campanhas de marketing.",
    features: ["OpenBot", "WhatsApp", "Desenvolvimento", "Conteúdo e marketing"],
  },
  {
    icon: BrainCircuit,
    title: "Implementação de IA para empresas",
    description:
      "Identifico onde a IA pode ajudar sua equipe e integro recursos como busca em documentos, classificação de solicitações e geração de relatórios aos sistemas que ela já usa.",
    features: ["Diagnóstico", "Documentos", "Integração de IA", "Implantação"],
  },
  {
    icon: LayoutDashboard,
    title: "Desenvolvimento full-stack",
    description:
      "Desenvolvo sites, lojas, portais, dashboards e sistemas SaaS. Cuido da interface, das APIs, do banco de dados e das integrações.",
    features: ["Sites e lojas", "SaaS", "APIs", "Bancos de dados"],
  },
  {
    icon: Rocket,
    title: "MVPs e novos produtos",
    description:
      "Tiro a primeira versão do papel. Defino com você o fluxo essencial, construo o produto e coloco no ar para testar com usuários reais.",
    features: ["Prototipagem", "Escopo", "Validação", "Deploy"],
  },
  {
    icon: Wrench,
    title: "Evolução de sistemas",
    description:
      "Assumo projetos já em funcionamento para corrigir bugs, investigar lentidão, atualizar a base e entregar novas funcionalidades.",
    features: ["Diagnóstico", "Performance", "Refatoração", "Manutenção"],
  },
];

export default function Services() {
  return (
    <section id="servicos" className="py-24 relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-accent-secondary/5 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <SectionHeading
          title="Serviços"
          subtitle="Desenvolvimento de software, automação de operações e implantação de IA"
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={staggerItem}>
              <GlassCard
                className="h-full group"
                glow={false}
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-accent/10 text-accent group-hover:bg-accent group-hover:text-bg-primary transition-colors duration-300">
                    <service.icon size={28} aria-hidden="true" />
                  </div>
                  <div>
                    <h3
                      className="text-xl font-semibold text-text-primary"
                      style={{ fontFamily: "var(--font-space-grotesk)" }}
                    >
                      {service.title}
                    </h3>
                  </div>
                </div>

                <p className="text-text-muted mb-4">{service.description}</p>

                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-2.5 py-1 text-xs bg-bg-secondary rounded-md text-text-muted"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-text-muted mt-8"
        >
          Valores combinados de acordo com a complexidade do projeto
        </motion.p>
      </div>
    </section>
  );
}
