import Image from "next/image";
import { Heading } from "../atoms/Heading";

const partners = [
  { src: "/logos/partners-logos/partner-logo (1).svg", alt: "Partner 1" },
  { src: "/logos/partners-logos/partner-logo (2).svg", alt: "Partner 2" },
  { src: "/logos/partners-logos/partner-logo (3).svg", alt: "Partner 3" },
  { src: "/logos/partners-logos/partner-logo (7).svg", alt: "Partner 4" },
  { src: "/logos/partners-logos/partner-logo (9).svg", alt: "Partner 5" },
  { src: "/logos/partners-logos/partner-logo (2).svg", alt: "Partner 6" },
];

export default function PartnersSection() {
  return (
    <section className="relative container mx-auto py-20 overflow-hidden text-white">
      {/* Heading */}
      <div className="mb-8 text-gray-600">
        <Heading as="h6" className="uppercase">Chosen by Forward-Thinking Brands</Heading>
      </div>
      {/* Scrolling Wrapper */}
      <div className="relative w-full overflow-hidden">
        <div className="flex w-max animate-partners-scroll gap-4">
          {[...partners, ...partners].map((partner, index) => (
            <div key={`${partner.alt}-${index}`} className="relative h-12 w-32 flex-shrink-0 border-1 border-gray-900">
              <Image
                src={partner.src}
                alt={partner.alt}
                fill
                className="object-contain grayscale opacity-70 transition  hover:opacity-100"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
