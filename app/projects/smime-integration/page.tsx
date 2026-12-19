import { ProjectCaseStudyPage } from "@/components/case-study";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Enterprise S/MIME Integration",
  description: "A case study on S/MIME certificate enrollment workflows, verification and lifecycle support.",
};

export default function SmimeIntegrationPage() {
  return <ProjectCaseStudyPage study={{
    title: "Enterprise S/MIME Integration", category: "Digital Trust / Email Security",
    challenge: "Enterprise email certificate workflows need to coordinate subscriber onboarding, verification and lifecycle activities across users and systems.",
    deliveryContext: "Workflow analysis, integration and UAT support are described here; production deployment status is not specified.",
    overview: "S/MIME uses digital certificates to support secure enterprise email. The work involved understanding and supporting certificate enrollment and lifecycle workflows within an enterprise implementation context.",
    contribution: ["Supported analysis of S/MIME certificate enrollment workflows", "Worked on subscriber onboarding and identity-verification activities", "Supported API integration and technical validation", "Supported UAT and certificate lifecycle activities"],
    value: "The work supported a clear, validated path for certificate enrollment and lifecycle activities while connecting technical workflow requirements with implementation support.",
    technologies: ["S/MIME", "PKI", "X.509", "REST API", "SOAP API"]
  }} />;
}
