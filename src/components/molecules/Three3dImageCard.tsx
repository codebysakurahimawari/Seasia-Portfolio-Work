import React from "react";
import Image from "next/image";
import { Heading } from "@/components/atoms/Heading";
import { Text } from "@/components/atoms/Text";
import { Button } from "@/components/atoms/Button";

interface Three3dImageCardProps {
  imageSrc: string;
  imageAlt?: string;
  title?: string;
  description?: string;
  buttonLabel?: string;
  onButtonClick?: () => void;
}

const Three3dImageCard: React.FC<Three3dImageCardProps> = ({
  imageSrc,
  imageAlt = "Card image",
  title = "TRUSTED BY WEB3 LEADERS",
  description = "community attention into ownership.",
  buttonLabel = "Stake",
  onButtonClick,
}) => {
  return (
    <div className="relative flex flex-col overflow-hidden  shadow-xl transition-transform duration-300 ">
      {/* Image Top */}
      <div className="relative h-48 w-full border border-gray-900">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-contain h-auto w-auto p-5"
          priority
        />
      </div>

      {/* Content */}
      <div className="flex flex-col p-4 ">
        <Heading as="h4" className="text-[#7247e8]">
          {title}
        </Heading>

        <Text size="sm" className="mt-2 text-white">
          {description}
        </Text>

        <div className="mt-8">
          <Button variant="secondary" size="md" width="full" onClick={onButtonClick}>
            {buttonLabel}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Three3dImageCard;
