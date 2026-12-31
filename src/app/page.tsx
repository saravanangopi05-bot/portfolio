import { HomeExperience } from "@/components/sections/HomeExperience";
import { AeoFaqSection } from "@/components/sections/AeoFaqSection";
import { TestimonialsAndFooter } from "@/components/sections/TestimonialsAndFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4]">
      <HomeExperience />
      <AeoFaqSection />
      <TestimonialsAndFooter />
    </div>
  );
}
