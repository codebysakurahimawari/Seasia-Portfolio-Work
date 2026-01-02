"use client";

import React from "react";
import { portfolioData } from "@/data/portfolioData";
import PortfolioCards from "@/components/molecules/PortfolioCards";
import { Button } from "@/components/atoms/Button";
import { StackedCutImages } from "@/components/atoms/StackedCutImages";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import router from "next/dist/client/router";

export default function brandingPortfolioPage() {
  return (
    <main>
      {/* Hero Section */}
      <section className="h-[65vh] w-full overflow-hidden bg-[#000] mt-16 ">
        <div className="container h-full relative mx-auto border border-gray-800 px-12">
          <div className="relative z-10 flex h-full w-full items-center">
            <div className="container flex justify-between gap-8 mx-auto w-full px-6">
              <div className="max-w-xl text-left text-white">
                {/* Headings */}
                <Heading as="h1" className="max-w-xl font-bold">
                  Crafting branding Applications <br /> That Inspire & Perform
                </Heading>

                <Heading as="h3" className="mt-4 text-gray-200">
                  Modern, Responsive <br /> branding Solutions for Your Brand
                </Heading>

                {/* Description */}
                <Text className="mt-6 text-white">
                  At Makemybrandlabs, we specialize in building branding applications
                  that combine sleek design, intuitive UX, and scalable
                  architecture to help businesses grow online.
                </Text>

                {/* Actions */}
                <div className="mt-12 flex items-center gap-4">
                  <Button>Explore branding Apps</Button>
                  <Button variant="secondary">Contact Us</Button>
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

      {/* branding Projects Section */}
      <section className="w-full py-16">
        <div className="mx-auto container px-4">
          <h2 className="text-3xl font-bold text-white mb-8">branding Applications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {portfolioData.branding.map((card, index) => (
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
      </section>
    </main>
  );
}
