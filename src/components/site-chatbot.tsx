"use client";

import { usePathname } from "next/navigation";
import {
  DemoChatbot,
  type DemoChatbotConfig,
} from "@/components/crm/chatbot";

const CONFIG: DemoChatbotConfig = {
  brand: "Aldergate Advisory",
  basePath: "/accounting-demo",
  assistantName: "Nadia",
  roleLabel: "Concierge",
  launcherLabel: "Ask Nadia",
  headline: "Questions about your books or taxes?",
  greeting:
    "I'm Nadia, Aldergate's concierge. Ask about bookkeeping, tax returns, fees or booking a call, and I'll point you to the right person.",
  placeholder: "Ask about bookkeeping, tax or fees",
  accent: "#4a5a35",
  launcherBg: "#0e1209",
  funnelCta: { label: "See what you could save", href: "/funnel" },
  suggestions: [
    {
      prompt: "How are your fees set?",
      reply:
        "We bill a fixed monthly retainer, not by the hour. It's scoped to how many entities you have, your transaction volume and how much CFO time you want. A quick question on Slack or a lender letter never brings a surprise invoice.",
      followUps: ["What's included each month?", "Book a call"],
      action: { label: "Get a fee estimate", href: "/funnel" },
    },
    {
      prompt: "Should I be an S-Corp?",
      reply:
        "It can lower self-employment tax, but reasonable compensation, state franchise fees and QBI limits all change the answer. Our estimator models your profit and entity type. A partner then reviews the numbers with you before you elect anything.",
      followUps: ["How do you handle bookkeeping?", "Talk to a person"],
      action: { label: "Estimate my savings", href: "/funnel" },
    },
    {
      prompt: "Book a call",
      reply:
        "Calls are Monday to Friday, 8:30 AM to 6:00 PM ET, with a partner in New York or Austin. Share a few details about your business and we'll confirm a time. It's usually the same or next business day.",
      followUps: ["Where are your offices?", "How are your fees set?"],
      action: { label: "Request a call", href: "/funnel" },
    },
  ],
  intents: [
    {
      id: "pricing",
      keywords: [
        "price", "pricing", "cost", "costs", "fee", "fees", "retainer", "rate",
        "rates", "hourly", "how much", "quote", "billing", "invoice", "afford",
      ],
      reply:
        "Every engagement runs on a fixed monthly retainer, based on entity count, transaction volume and how often you want CFO sessions. There's no hourly billing, so routine questions don't cost extra. Tell us about your business and we'll quote a number.",
      followUps: ["What's included each month?", "Book a call"],
      action: { label: "Get a fee estimate", href: "/funnel" },
    },
    {
      id: "services",
      keywords: [
        "service", "services", "what do you do", "offer", "included", "payroll",
        "audit", "entity", "restructuring", "cross-border", "international",
        "cfo", "forecast", "acquisition", "tax return", "tax returns", "filing",
      ],
      reply:
        "Monthly: business tax returns, bookkeeping with a Day-5 close, and payroll filings. When things change: audit preparation and entity setup. When you grow: cross-border tax, fractional CFO work, and buying or selling a company. A partner reviews everything we file.",
      followUps: ["How are your fees set?", "Should I be an S-Corp?"],
      action: { label: "Find the right service", href: "/funnel" },
    },
    {
      id: "booking",
      keywords: [
        "book", "booking", "call", "meeting", "meet", "schedule", "appointment",
        "consultation", "consult", "available", "availability", "discovery", "intro",
      ],
      reply:
        "Book an intro call with a partner, Monday to Friday, 8:30 AM to 6:00 PM ET. It's free, and we'll tell you honestly whether we're a fit. Most switches from a current accountant take two to three weeks.",
      followUps: ["How long to switch accountants?", "Where are your offices?"],
      action: { label: "Request a call", href: "/funnel" },
    },
    {
      id: "location",
      keywords: [
        "where", "office", "offices", "address", "location", "hours", "open",
        "new york", "austin", "nyc", "texas", "visit", "remote", "states",
        "multi-state", "nationwide",
      ],
      reply:
        "We have two offices: 380 Madison Ave, Suite 2100, New York, and 405 Colorado St, Floor 14, Austin. Hours are Monday to Friday, 8:30 AM to 6:00 PM ET. We also serve clients across multiple states and work remotely.",
      followUps: ["Book a call", "Talk to a person"],
    },
    {
      id: "faq",
      keywords: [
        "s-corp", "s corp", "scorp", "llc", "c-corp", "bookkeeping", "books",
        "quickbooks", "xero", "gusto", "close", "monthly close", "deduction",
        "deductions", "savings", "save", "tax savings", "switch", "switching",
        "transition", "reasonable compensation", "qbi",
      ],
      reply:
        "Bookkeeping: we keep accrual books in QuickBooks or Xero and close them by business day five each month. S-Corp: it may cut self-employment tax, but reasonable pay and state fees matter. Switching: most clients move over in two to three weeks, and we coordinate with your old CPA.",
      followUps: ["How are your fees set?", "Book a call"],
      action: { label: "Estimate my savings", href: "/funnel" },
    },
    {
      id: "contact",
      keywords: [
        "phone", "number", "talk", "human", "person", "partner", "speak",
        "email", "contact", "reach", "someone", "real person", "cpa",
      ],
      reply:
        "A real person will help you. Call (212) 555-0186, Monday to Friday, 8:30 AM to 6:00 PM ET, or write to advisory@aldergate-demo.example. Aldergate is a made-up firm, so those contact details are for the demo only. Leave your details in the form and a partner replies.",
      followUps: ["Book a call", "How are your fees set?"],
      action: { label: "Leave your details", href: "/funnel" },
    },
  ],
  fallbackReply:
    "I'm not sure about that one, but I can help with fees, bookkeeping, tax returns, entity questions and booking a call. Try one of those, or call (212) 555-0186.",
};

export function SiteChatbot() {
  const pathname = usePathname();
  return <DemoChatbot config={CONFIG} pathname={pathname} />;
}
