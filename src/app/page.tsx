"use client";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { Button } from "@/components/atoms/Button";
import NumberStatsCard from "@/components/molecules/NumberStatsCard";
import OurPartners from "@/components/organisms/OurPartners";
import Three3dImageCard from "@/components/molecules/Three3dImageCard";
import PortfolioCards from "@/components/molecules/PortfolioCards";
import PortfolioSection from "@/components/organisms/PortfolioSection";
import PortfolioCTABanner from "@/components/organisms/PortfolioCTABanner";
import { StackedCutImages } from "@/components/atoms/StackedCutImages";

export default function HeroSection() {
  return (
    <main className="bg-black">
      <section className=" h-[75vh] w-full overflow-hidden bg-[#000]">
        <div className="container overflow-hidden h-full relative mx-auto">
        
          <div className="relative z-10 flex h-full w-full items-center">
            <div className="container flex justify-between gap-12  mx-auto w-full px-6">
              <div className="max-w-lg text-left text-white">
                {/* Headings */}
                <Heading as="h1" className=" max-w-md  font-bold">
                  Building <br /> Digital Experiences That Drive Results
                </Heading>

                <Heading as="h3" className="mt-4  text-gray-200">
                  Web, Mobile & Brand <br /> Experiences Built for Growth
                </Heading>

                {/* Description */}
                <Text className="mt-6 text-white">
                  Makemybrandlabs partners with forward-thinking brands to create digital products that engage users, strengthen identity, and accelerate growth.
                </Text>

                {/* Actions */}
                <div className="mt-12 flex items-center gap-4">
                  <Button >Explore Portfolio</Button>
                  <Button variant="secondary">Get in Touch</Button>
                </div>
              </div>

              <div className="relative w-[40vw] h-[420px] hidden lg:block">
                {/* BACK IMAGE */}
                <StackedCutImages
                  frontSrc="/images/homepage-1.png"
                  backSrc="/images/homepage-2.png"
                  size="lg"
                />

              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full ">
        <div className="mx-auto container px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            <NumberStatsCard
              title="120+"
              description="PROJECTS DELIVERED"

            />

            <NumberStatsCard
              title="8+"
              description="YEARS OF EXPERIENCE"

            />

            <NumberStatsCard
              title="40+"
              description="CLIENTS WORLDWIDE"

            />

            <NumberStatsCard
              title="15+"
              description="INDUSTRIES SERVED"

            />

          </div>
        </div>
      </section>

      <OurPartners />

      <section className="w-full py-16">
        <div className="mx-auto container px-4">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {instructionCards.map((card, index) => (
              <Three3dImageCard
                key={index}
                imageSrc={card.imageSrc}
                imageAlt={card.title}
                title={card.title}
                description={card.description}
                buttonLabel={card.buttonLabel}
                onButtonClick={card.onClick}
              />
            ))}
          </div>
        </div>
      </section>


      <PortfolioSection />

      <PortfolioCTABanner />


    </main>
  );
}


const instructionCards = [
  {
    imageSrc: "/images/cards-images/instruction (1).png",
    title: "Web Applications",
    description:
      "We design and build web platforms that are scalable, robust, and user-friendly. Every project delivers measurable results and seamless digital experiences.",
    buttonLabel: "Explore Web Apps",
    onClick: () => {
      console.log("Explore Web Apps");
    },
  },
  {
    imageSrc: "/images/cards-images/instruction (2).png",
    title: "Mobile Apps",
    description:
      "We craft mobile applications for iOS and Android that engage users. Each app drives retention and business growth across every device and platform.",
    buttonLabel: "Explore Mobile Apps",
    onClick: () => {
      console.log("Explore Mobile Apps");
    },
  },
  {
    imageSrc: "/images/cards-images/instruction (3).png",
    title: "Branding / Presentation",
    description:
      "We create compelling brand identities and visual systems that strengthen presence. Every design communicates value and resonates with your audience.",
    buttonLabel: "View Branding Work",
    onClick: () => {
      console.log("View Branding Work");
    },
  },
  {
    imageSrc: "/images/cards-images/instruction (4).png",
    title: "Digital Strategy & UX",
    description:
      "We provide end-to-end strategy and UX design for every project. Our approach ensures products are intuitive, user-centric, and growth-focused.",
    buttonLabel: "Learn About Strategy",
    onClick: () => {
      console.log("Learn About Strategy");
    },
  },
];

const portfolioCards = [
  {
    imageSrc: "/images/cards-images/portfolio/ledger.png",
    title: "EdTech / Learning Technology",
    description: "LEDGER",
    buttonLabel: "View Project",
    onClick: () => {
      console.log("View LEDGER");
    },
  },
  {
    imageSrc: "/images/cards-images/portfolio/brandx.png",
    title: "Lifestyle Mobile Experience",
    description: "BRAND X",
    buttonLabel: "View Project",
    onClick: () => {
      console.log("View BRAND X");
    },
  },
  {
    imageSrc: "/images/cards-images/portfolio/shopvista.png",
    title: "E-Commerce Platform Redesign",
    description: "SHOPVISTA",
    buttonLabel: "View Project",
    onClick: () => {
      console.log("View SHOPVISTA");
    },
  },
  {
    imageSrc: "/images/cards-images/portfolio/medconnect.png",
    title: "Healthcare Patient Portal",
    description: "MEDCONNECT",
    buttonLabel: "View Project",
    onClick: () => {
      console.log("View MEDCONNECT");
    },
  },
  {
    imageSrc: "/images/cards-images/portfolio/apexfinance.png",
    title: "FinTech Investment Platform",
    description: "APEX FINANCE",
    buttonLabel: "View Project",
    onClick: () => {
      console.log("View APEX FINANCE");
    },
  },
  {
    imageSrc: "/images/cards-images/portfolio/innovatelabs.png",
    title: "Corporate Brand Identity System",
    description: "INNOVATE LABS",
    buttonLabel: "View Project",
    onClick: () => {
      console.log("View INNOVATE LABS");
    },
  },
  {
    imageSrc: "/images/cards-images/portfolio/taskflow.png",
    title: "SaaS Project Management Tool",
    description: "TASKFLOW",
    buttonLabel: "View Project",
    onClick: () => {
      console.log("View TASKFLOW");
    },
  },
  {
    imageSrc: "/images/cards-images/portfolio/collabhub.png",
    title: "Digital Workspace Platform",
    description: "COLLABHUB",
    buttonLabel: "View Project",
    onClick: () => {
      console.log("View COLLABHUB");
    },
  },
  {
    imageSrc: "/images/cards-images/portfolio/technova.png",
    title: "Cloud Infrastructure Dashboard",
    description: "TECHNOVA",
    buttonLabel: "View Project",
    onClick: () => {
      console.log("View TECHNOVA");
    },
  },
  {
    imageSrc: "/images/cards-images/portfolio/homescout.png",
    title: "Real Estate Listing App",
    description: "HOMESCOUT PRO",
    buttonLabel: "View Project",
    onClick: () => {
      console.log("View HOMESCOUT PRO");
    },
  },
  {
    imageSrc: "/images/cards-images/portfolio/quickbite.png",
    title: "Food Delivery Mobile App",
    description: "QUICKBITE",
    buttonLabel: "View Project",
    onClick: () => {
      console.log("View QUICKBITE");
    },
  },
  {
    imageSrc: "/images/cards-images/portfolio/datavision.png",
    title: "Business Intelligence Suite",
    description: "DATAVISION",
    buttonLabel: "View Project",
    onClick: () => {
      console.log("View DATAVISION");
    },
  },
];


