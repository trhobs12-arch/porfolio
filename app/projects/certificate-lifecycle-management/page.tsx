import { ProjectCaseStudyPage } from "@/components/case-study";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certificate Lifecycle Management",
  description: "A case study on certificate lifecycle management implementation, integration and workflow validation.",
};

export default function CertificateLifecycleManagementPage() {
  return <ProjectCaseStudyPage study={{
    title: "Certificate Lifecycle Management", category: "Digital Trust / PKI",
    challenge: "Certificate requests, validation and lifecycle activities need to be managed in an implementable workflow across products and enterprise environments.",
    deliveryContext: "Implementation and deployment support are described here; specific production deployment status is not specified.",
    overview: "Certificate lifecycle management brings certificate-related activities into a defined workflow, helping teams manage certificate requests, validation and lifecycle activities in a practical enterprise environment.",
    contribution: ["Supported product implementation, installation, configuration and deployment activities", "Worked with requirements and workflow validation for certificate-based security solutions", "Supported integration, technical testing, UAT and deployment activities", "Prepared documentation and supported customer onboarding and training"],
    value: "The focus was on helping move certificate lifecycle requirements into an implementable workflow, with practical support across configuration, validation and deployment.",
    technologies: ["PKI", "CLM", "SSL/TLS", "REST API", "X.509"]
  }} />;
}
