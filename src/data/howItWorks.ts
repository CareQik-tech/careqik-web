import type { WorkflowStep } from "../types/care";

/**
 * How CareQik Works Section Copy & 4-Step Workflow
 */
export const HOW_IT_WORKS_INTRO = {
  eyebrow: "HOW CAREQIK WORKS",
  heading: "Hand over the stress in four gentle, effortless steps.",
  description:
    "When a loved one is unwell, the last thing your family needs is a complicated booking process. Reaching CareQik takes less than two minutes.",
  helperPrompt:
    "Does your parent need wheelchair assistance, extra patience, or a specific language?",
  helperCtaLabel: "Talk to Us on WhatsApp",
  helperWhatsAppMessage:
    "Hello CareQik Team, I would like to share our hospital visit requirements and understand how CareQik works.",
} as const;

export const HOW_IT_WORKS_STEPS: readonly WorkflowStep[] = [
  {
    step: "01",
    title: "Share Your Care Needs",
    description:
      "Simply message or call us with the hospital name, appointment date, and any special comfort, language, or mobility needs.",
    detail: "Quick online booking intake with mobility & preference options.",
  },
  {
    step: "02",
    title: "Dedicated Coordinator Confirmed",
    description:
      "We carefully review your loved one’s requirements and assign a verified, empathetic Care Coordinator—sharing their details with you ahead of time.",
    detail: "Coordinator details shared ahead of scheduled visit.",
  },
  {
    step: "03",
    title: "Calm, Step-by-Step Hospital Support",
    description:
      "From doorstep pickup to OPD queues, diagnostic labs, billing, and pharmacy runs, your coordinator stays gently by their side without ever rushing them.",
    detail: "Structured communication updates provided to designated family members.",
  },
  {
    step: "04",
    title: "Safe Drop-Off & Family Wrap-Up",
    description:
      "Once the visit concludes, we escort your loved one comfortably back home and share a clear Digital Visit Report with designated family members.",
    detail: "Organized visit wrap-up and prescription documentation.",
  },
] as const;
