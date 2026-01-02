import { Heading } from "@/components/atoms/Heading";
import { StackedCutImages } from "@/components/atoms/StackedCutImages";
import { StackedCutImagesMain } from "@/components/atoms/StackedCutImagesMain";
import { Text } from "@/components/atoms/Text";

import NumberStatsCard from "@/components/molecules/NumberStatsCard";
import { PortfolioGallery } from "@/components/organisms/GallerySection";
import { KeyFeaturesSection } from "@/components/organisms/KeyFeaturesSection";
import PortfolioCTABanner from "@/components/organisms/PortfolioCTABanner";
import PortfolioHero from "@/components/organisms/PortfolioHero";
import { TechStackSection } from "@/components/organisms/TechStackSection";
import { Accessibility, Compass, Cpu, Feather, Layout, Shield, Users, Zap } from "lucide-react";
import { FaReact, FaNodeJs, FaAws, FaDocker } from "react-icons/fa";
import { SiTypescript, SiTailwindcss, SiPostgresql, SiGraphql } from "react-icons/si";
import { MdWork } from "react-icons/md"; // for generic project icon

export default function PortfolioDetailPage() {
  return (
    <main className="space-y-20">
      <PortfolioHero />

      <section className="w-full ">
        <div className="mx-auto container px-4">

          <div className="max-w-5xl text-left text-white">

            <Heading as="h2" className="  text-gray-200">
              Project Overview
            </Heading>

            {/* Description */}
            <Text className="mt-4 text-white">
              MMB served as their development partner, combining branding, UX/UI, product strategy, blockchain, and AI expertise to deliver end-to-end solutions from discovery to launch through design thinking and rapid iteration.
            </Text>

          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mt-12">
            <NumberStatsCard
              title="6 Months"
              description="PROJECT DURATION"
              headingAs="h3"
            />

            <NumberStatsCard
              title="8 People"
              description="TEAM MEMBERS"
              headingAs="h3"
            />

            <NumberStatsCard
              title="98%"
              description="USER SATISFACTION"
              headingAs="h3"
            />

            <NumberStatsCard
              title="+45%"
              description="PERFORMANCE BOOST"
              headingAs="h3"
            />

          </div>

        </div>
      </section>

      <div className="relative h-[65vh] hidden lg:block max-w-7xl mx-auto w">
        {/* BACK IMAGE */}
        <PortfolioGallery
          images={[
            "/images/portfolio-images/portfolio-img (1).jpg",
            "/images/portfolio-images/portfolio-img (2).jpg",
            "/images/portfolio-images/portfolio-img (3).jpg",
            "/images/portfolio-images/portfolio-img (7).jpg",
          ]}
          autoPlayInterval={4000} // optional, default 5 seconds
        />

      </div>

      <KeyFeaturesSection features={featuresData} />
      <TechStackSection features={techstack} />


      <PortfolioCTABanner />
    </main>
  );
}


const featuresData = [
  { icon: <Layout />, title: "Responsive Design Across All Devices" },
  { icon: <Feather />, title: "Intuitive User Interface" },
  { icon: <Zap />, title: "Modern and Clean Design Aesthetic" },
  { icon: <Cpu />, title: "Optimized Performance and Loading Times" },
  { icon: <Compass />, title: "Seamless Navigation Experience" },
  { icon: <Accessibility />, title: "Enhanced Accessibility Standards" },
];


const techstack = [
  { icon: <FaReact className="text-blue-500" />, title: "React" },
  { icon: <SiTypescript className="text-blue-700" />, title: "TypeScript" },
  { icon: <SiTailwindcss className="text-teal-400" />, title: "Tailwind CSS" },
  { icon: <FaNodeJs className="text-green-500" />, title: "Node.js" },
  { icon: <SiPostgresql className="text-blue-600" />, title: "PostgreSQL" },
  { icon: <FaAws className="text-orange-400" />, title: "AWS" },
  { icon: <FaDocker className="text-blue-400" />, title: "Docker" },
  { icon: <SiGraphql className="text-pink-500" />, title: "GraphQL" },
];