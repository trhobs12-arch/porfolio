import { Slideshow } from "@/components/slideshow/slideshow";
import {
  AboutSlide,
  ContactSlide,
  ExpertiseSlide,
  ExperienceSlide,
  IntroductionSlide,
  KnowledgeSlide,
  ProjectsSlide,
} from "@/components/slideshow/slides";
import {
  DeliveryManagementSlide,
  ProductEngineeringSlide,
} from "@/components/slideshow/delivery-slides";

export default function Home() {
  return (
    <Slideshow
      slides={[
        { id: "introduction", label: "Introduction", content: <IntroductionSlide /> },
        { id: "about", label: "About me", content: <AboutSlide /> },
        { id: "expertise", label: "Technical expertise", content: <ExpertiseSlide /> },
        { id: "delivery", label: "Project & delivery", content: <DeliveryManagementSlide /> },
        { id: "product-engineering", label: "Product engineering", content: <ProductEngineeringSlide /> },
        { id: "experience", label: "Professional experience", content: <ExperienceSlide /> },
        { id: "projects", label: "Selected projects", content: <ProjectsSlide /> },
        { id: "knowledge", label: "Digital trust knowledge", content: <KnowledgeSlide /> },
        { id: "contact", label: "Contact", content: <ContactSlide /> },
      ]}
    />
  );
}
