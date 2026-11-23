import Image from "next/image";
import React from "react";
import LandingOverlay from "../../LandingOverlay/LandingOverlay";
import landingImage from "../../../../../../public/images/landingBg.webp";

const LandingPart = () => {
  return (
    <div className="relative min-h-screen">
      <Image
        src={landingImage}
        alt="image-background"
        width={3553}
        height={2370}
        placeholder="blur"
        className="absolute top-0 left-0 w-full h-full object-cover z-0 "
      />

      {/* Landing Gradient overLay */}
      <div
        className="
            absolute top-0 left-0 w-full h-full z-10
            bg-gradient-to-b from-[#fbfbfb20] to-[#FBFBFB]
            dark:bg-gradient-to-b dark:from-[#0206104c] dark:to-[#020610]
"
      ></div>

      {/* Landing Content */}
      <LandingOverlay />

      {/* Image and Info Section */}
      <h1 className="text-base-75">Image and info</h1>
    </div>
  );
};

export default LandingPart;
