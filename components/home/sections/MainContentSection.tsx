import Header from "@/components/home/layout/Header";
import Section from "@/components/home/sections/Section";
import PageOurServicesSection from "@/components/home/sections/PageOurServicesSection";
import HowItWorksSection from "@/components/home/sections/HowItWorksSection";
import CarePetSection from "@/components/home/sections/CarePetSection";
import BookConsultationSection from "@/components/home/sections/BookConsultationSection";
import CostOfWalkingSection from "@/components/home/sections/CostOfWalkingSection";
import Section2 from "@/components/home/sections/Section2";

export default function MainContentSection() {
  return (
    <main className="main-page" data-v-c4136270="">
      <Header />
      <div className="page" data-v-c4136270="">
        <div className="main-page__wrap" data-v-c4136270="">
          <Section />
          <PageOurServicesSection />
        </div>
        <HowItWorksSection />
        <CarePetSection />
        <BookConsultationSection />
        <CostOfWalkingSection />
        <Section2 />
      </div>
    </main>
  );
}
