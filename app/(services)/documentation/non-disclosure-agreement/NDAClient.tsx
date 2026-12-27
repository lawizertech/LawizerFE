"use client";

import ServicePageLayout from "@/components/client/ServicePageLayout";
import { DynamicHeroWithAddons } from "@/components/client/DynamicServicePageTemplate";

export default function NDAClient() {
  const pageData = {
    title: "Non-Disclosure Agreement (NDA)",
    subtitle: "Protect confidential information before you share it with a co-founder, investor, employee, vendor or potential partner.",
    badgeText: "DRAFTED BY LEGAL EXPERTS",
    icon: "shield" as any,
    serviceID: "non-disclosure-agreement",
    contentTitle: "Overview",
    contentDescription: "A Non-Disclosure Agreement (NDA) is a legally binding contract that protects sensitive information shared between two or more parties. It's one of the simplest and most effective ways to reduce risk before a conversation, a hire, or a partnership goes any further.\n\nNDAs can be one-way (only one party shares confidential information) or mutual (both parties share information and both are bound). The right structure depends on your specific situation, which is exactly what we discuss with you before drafting.",
    section1Title: "Key Protections & Benefits",
    benefits: [
      {
        icon: "shield",
        text: "Protects sensitive business information and trade secrets."
      },
      {
        icon: "scale",
        text: "Legally enforceable protection in case of unauthorized disclosure."
      },
      {
        icon: "users",
        text: "Enables safe collaboration, partnerships, and funding discussions."
      },
      {
        icon: "fileText",
        text: "Customized NDA drafting based on your business or project needs."
      }
    ],
    sections: [
      {
        title: "Pre-Requisites for Drafting",
        icon: "checkCircle",
        type: "list",
        data: [
          "Details of all parties involved",
          "Nature and scope of confidential information",
          "Duration of confidentiality obligations",
          "Exclusions and permitted disclosures"
        ]
      },
      {
        title: "What Lawizer Delivers",
        icon: "scale",
        type: "grid",
        data: [
          "Tailor-made Non-Disclosure Agreement drafting",
          "Clear definition of confidential information",
          "Balanced obligations for both parties",
          "Legally enforceable NDA aligned with business goals"
        ]
      },
      {
        title: "When you need one",
        icon: "fileText",
        type: "list",
        data: [
          "Before discussing your idea with a co-founder or partner",
          "Before pitching to an investor or lender",
          "When onboarding an employee with access to sensitive data",
          "Before engaging a vendor, agency or contractor",
          "Ahead of a merger, acquisition or due-diligence process",
          "Before sharing product designs, code or trade secrets"
        ]
      },
      {
        title: "What's typically covered",
        icon: "shield",
        type: "grid",
        data: [
          "Definition of confidential information",
          "One-way or mutual obligations",
          "Duration of confidentiality",
          "Permitted use & exclusions",
          "Return/destruction of information",
          "Remedies & jurisdiction"
        ]
      },
      {
        title: "Information we'll ask for",
        icon: "checkCircle",
        type: "list",
        data: [
          "Names and addresses of all parties involved",
          "Whether it's one-way or mutual",
          "What kind of information needs protecting",
          "How long confidentiality should last",
          "Governing law / jurisdiction preference",
          "Any specific clauses you already have in mind"
        ]
      },
      {
        title: "How it works",
        icon: "users",
        type: "list",
        data: [
          "Share your brief: Tell us about the parties and what needs protecting.",
          "Get your quote: We call you back with a clear, upfront quote.",
          "We draft it: Our legal team drafts the NDA to your specifics.",
          "Review & finalise: We walk you through it before it's signed."
        ]
      }
    ],
    faqs: [
      {
        q: "What is a Non-Disclosure Agreement (NDA)?",
        a: "A Non-Disclosure Agreement is a legal contract that obligates parties to keep shared confidential information private and protected from unauthorized disclosure."
      },
      {
        q: "Why is an NDA important for startups and businesses?",
        a: "An NDA protects sensitive business information and trade secrets, allowing startups and businesses to discuss ideas, partnerships, or funding safely."
      },
      {
        q: "What should an NDA clearly define?",
        a: "An NDA must define what constitutes confidential information, the duration of confidentiality, permitted disclosures, and consequences of breach."
      },
      {
        q: "How long does an NDA take to draft?",
        a: "Straightforward NDAs are typically ready within 1–2 business days once we understand your requirement. More detailed or negotiated NDAs may take a little longer."
      },
      {
        q: "Can one NDA cover multiple parties?",
        a: "Yes. Multi-party NDAs are common, for example when a founder, an investor and an advisor are all part of the same conversation. Let us know upfront so it's scoped correctly."
      },
      {
        q: "Is an NDA enforceable in India?",
        a: "Yes, NDAs are enforceable as contracts under the Indian Contract Act, 1872, provided they are drafted clearly and signed by all parties. Enforceability in practice depends on how specific and reasonable the terms are."
      },
      {
        q: "Do you offer both one-way and mutual NDAs?",
        a: "Yes — we'll help you decide which structure fits your situation during the initial call, based on who is sharing information and who isn't."
      }
    ],
    theme: {
      orb1: "bg-purple-500/20",
      orb2: "bg-indigo-500/20",
      iconBg: "from-indigo-500 to-purple-600",
      badgeText: "text-indigo-600 bg-indigo-50",
    },
    primaryColor: "text-indigo-600",
    primaryBg: "bg-gradient-to-r from-indigo-600 to-blue-600",
    primaryHoverBg: "bg-gradient-to-r from-indigo-700 to-blue-700",
    price: 1499,
    originalPrice: 1999,
    addons: [
      "NDA Draft",
      "Confidential Info Definition",
      "Duration & Permitted Disclosures",
      "Breach & Remedies Clauses"
    ],
    closingCta: {
      eyebrow: "100% FREE CONSULTATION",
      title: "Ready to protect your business?",
      subtitle: "Schedule a free consultation to discuss your Non-Disclosure Agreement and receive the most reasonable quote.",
      features: [
        "100% free consultation",
        "Expertly drafted",
        "Most reasonable quote"
      ],
      buttonText: "Request a Callback",
      buttonSubtext: "100% Secure & Confidential"
    }
  };

  return (
    <>
      <DynamicHeroWithAddons data={pageData as any} />
      {/* Re-use ServicePageLayout but hide its default hero */}
      <ServicePageLayout hideHero={true} {...(pageData as any)} />
    </>
  );
}
