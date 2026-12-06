import {
  Building,
  ChartBar,
  Cloud,
  CodeXml,
  Layers,
  Plug,
} from "lucide-react"
import type { Service } from "./types"

export const services: Service[] = [
  {
    title: "Full-Stack Web Development",
    description:
      "Modern React and TypeScript frontends backed by secure C# / ASP.NET Core APIs, built for performance and long-term maintainability.",
    icon: CodeXml,
    tags: ["React", "TypeScript", "ASP.NET Core"],
  },
  {
    title: "Business Systems & Automation",
    description:
      "Custom platforms for inventory, point of sale, recruitment, and operations that replace manual workflows with reliable digital processes.",
    icon: Layers,
    tags: ["Inventory", "POS", "Workflow automation"],
  },
  {
    title: "HRIS & ERP Implementation",
    description:
      "End-to-end HRIS and ERP configuration, payroll and timekeeping customization, biometric integrations, and client-specific reporting.",
    icon: Building,
    tags: ["HRIS", "Odoo ERP", "Payroll"],
  },
  {
    title: "API Development & Integration",
    description:
      "Well-documented REST APIs, authentication flows, and third-party integrations that connect your systems without fragile workarounds.",
    icon: Plug,
    tags: ["REST API", "JWT / OAuth", "System integration"],
  },
  {
    title: "Dashboards & Reporting",
    description:
      "Operational dashboards and automated reports that turn scattered business data into clear, decision-ready insight.",
    icon: ChartBar,
    tags: ["Analytics", "Jasper reports", "Data visualization"],
  },
  {
    title: "Deployment & Technical Consulting",
    description:
      "Cloud deployment, CI/CD setup, system configuration, and hands-on technical guidance from planning through production support.",
    icon: Cloud,
    tags: ["Azure", "Cloudflare", "CI/CD"],
  },
]
