"use client"; // 🔥 Client component for useRouter

import { useState } from "react";
import { useRouter } from "next/navigation"; // App Router
import { Heading } from "../atoms/Heading";
import Text from "../atoms/Text";
import PortfolioCards from "../molecules/PortfolioCards";
import { Button } from "../atoms/Button";

// --- Tab Type ---
type TabKey = "web" | "mobile" | "digital" | "branding";

// --- Portfolio Card Type ---
interface PortfolioCard {
  title: string;
  description: string;
  imageSrc: string;
  buttonLabel: string;
}

// --- Portfolio Data ---
const portfolioData: Record<TabKey, PortfolioCard[]> = {
  web: [
    { title: "Nova Commerce", description: "High-performance eCommerce platform", imageSrc: "/images/portfolio-images/portfolio-img (1).jpg", buttonLabel: "View" },
    { title: "Orbit Landing", description: "Conversion-focused marketing site", imageSrc: "/images/portfolio-images/portfolio-img (2).jpg", buttonLabel: "View" },
    { title: "Pulse Dashboard", description: "Real-time analytics interface", imageSrc: "/images/portfolio-images/portfolio-img (3).jpg", buttonLabel: "View" },
    { title: "Atlas Web3", description: "Blockchain analytics portal", imageSrc: "/images/portfolio-images/portfolio-img (4).jpg", buttonLabel: "View" },
    { title: "Echo Studio", description: "Creative portfolio website", imageSrc: "/images/portfolio-images/portfolio-img (5).jpg", buttonLabel: "View" },
    { title: "Zen Admin", description: "Scalable admin panel UI", imageSrc: "/images/portfolio-images/portfolio-img (6).jpg", buttonLabel: "View" },
    { title: "Forge Marketplace", description: "Multi-vendor marketplace UI", imageSrc: "/images/portfolio-images/portfolio-img (9).jpg", buttonLabel: "View" },
    { title: "Summit Finance", description: "Fintech web application", imageSrc: "/images/portfolio-images/portfolio-img (10).jpg", buttonLabel: "View" },
    { title: "Aurora AI", description: "AI-powered insights platform", imageSrc: "/images/portfolio-images/portfolio-img (11).jpg", buttonLabel: "View" },
    { title: "Lumen Ventures", description: "Startup investment website", imageSrc: "/images/portfolio-images/portfolio-img (12).jpg", buttonLabel: "View" },
  ],

  mobile: [
    { title: "FlowPay", description: "Mobile payments application", imageSrc: "/images/portfolio-images/portfolio-img (13).jpg", buttonLabel: "View" },
    { title: "Trackly", description: "Fitness & habit tracking app", imageSrc: "/images/portfolio-images/portfolio-img (14).jpg", buttonLabel: "View" },
    { title: "SnapOrder", description: "On-demand food ordering", imageSrc: "/images/portfolio-images/portfolio-img (1).jpg", buttonLabel: "View" },
    { title: "Streamly", description: "Live content streaming app", imageSrc: "/images/portfolio-images/portfolio-img (7).jpg", buttonLabel: "View" },
    { title: "CareSync", description: "Health monitoring solution", imageSrc: "/images/portfolio-images/portfolio-img (8).jpg", buttonLabel: "View" },
    { title: "Eventix", description: "Event booking & tickets", imageSrc: "/images/portfolio-images/portfolio-img (9).jpg", buttonLabel: "View" },
    { title: "Rentify", description: "Property rental platform", imageSrc: "/images/portfolio-images/portfolio-img (10).jpg", buttonLabel: "View" },
  ],

  digital: [
    { title: "Growth Engine", description: "Multi-channel growth strategy", imageSrc: "/images/portfolio-images/portfolio-img (11).jpg", buttonLabel: "View" },
    { title: "AdScale", description: "Performance marketing campaigns", imageSrc: "/images/portfolio-images/portfolio-img (12).jpg", buttonLabel: "View" },
    { title: "SEO Elevate", description: "Search visibility optimization", imageSrc: "/images/portfolio-images/portfolio-img (13).jpg", buttonLabel: "View" },
    { title: "Email Forge", description: "Lifecycle email automation", imageSrc: "/images/portfolio-images/portfolio-img (14).jpg", buttonLabel: "View" },
    { title: "Brand Reach", description: "Influencer & outreach campaigns", imageSrc: "/images/portfolio-images/portfolio-img (3).jpg", buttonLabel: "View" },
    { title: "Conversion Stack", description: "Funnel & CRO optimization", imageSrc: "/images/portfolio-images/portfolio-img (4).jpg", buttonLabel: "View" },
  ],

  branding: [
    { title: "Vertex Identity", description: "Complete brand identity system", imageSrc: "/images/portfolio-images/portfolio-img (9).jpg", buttonLabel: "View" },
    { title: "Aura Brand", description: "Luxury brand positioning", imageSrc: "/images/portfolio-images/portfolio-img (10).jpg", buttonLabel: "View" },
    { title: "Foundry", description: "Startup brand foundation", imageSrc: "/images/portfolio-images/portfolio-img (11).jpg", buttonLabel: "View" },
    { title: "Reframe", description: "Corporate rebrand execution", imageSrc: "/images/portfolio-images/portfolio-img (12).jpg", buttonLabel: "View" },
  ],
};

export default function PortfolioSection() {
  const [activeTab, setActiveTab] = useState<TabKey>("web");
  const router = useRouter();

  const tabs: TabKey[] = ["web", "mobile", "digital", "branding"];

  return (
    <section className="w-full py-16">
      <div className="mx-auto container px-4">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <Heading as="h2" className="mt-4 text-gray-200">
            Explore Our Work
          </Heading>
          <Text className="mt-2 text-white">
            See all Web, Mobile, and Digital Strategy projects. From concept to launch, explore case studies and innovative solutions crafted for measurable results.
          </Text>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mt-8 gap-4 flex-wrap">
          {tabs.map((tab) => (
            <Button
              key={tab}
              variant={activeTab === tab ? "primary" : "secondary"}
              size="md"
              width="auto"
              onClick={() => setActiveTab(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </Button>
          ))}
        </div>

        {/* Portfolio Cards */}
        <div className="mx-auto container px-4 mt-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {portfolioData[activeTab].map((card, index) => (
              <PortfolioCards
                key={index}
                imageSrc={card.imageSrc}
                imageAlt={card.title}
                title={card.title}
                description={card.description}
                buttonLabel={card.buttonLabel}
                onButtonClick={() => router.push("/PortfolioPage")} // 🔥 Routes to PortfolioPage
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
