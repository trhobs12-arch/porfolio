import { ProjectCaseStudyPage } from "@/components/case-study";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enterprise System Integration",
  description: "A case study covering enterprise system requirements, integration, testing and deployment support.",
};

export default function EnterpriseSystemIntegrationPage() {
  return <ProjectCaseStudyPage study={{
    title: "Enterprise System Integration", category: "Project Engineering",
    challenge: "Enterprise delivery requires business workflows, technical requirements and integration activities to align through testing and deployment.",
    deliveryContext: "Integration, SIT/UAT and deployment support are described here; production status is not specified.",
    overview: "Enterprise implementation requires coordination between business workflows, technical requirements and project delivery. This work covered supporting implementation activities from requirements gathering through testing and deployment.",
    contribution: ["Supported requirements gathering and stakeholder coordination", "Prepared workflows, mock-ups and technical documentation", "Coordinated system integration and testing activities", "Managed SIT and UAT activities", "Performed troubleshooting and root-cause analysis", "Supported implementation planning and deployment"],
    value: "The focus was on helping technical and business teams move from requirements to a validated implementation through clear coordination, testing and documentation.",
    technologies: ["API", "System Integration", "Business Analysis", "SIT", "UAT", "RCA", "Documentation"]
  }} />;
}
