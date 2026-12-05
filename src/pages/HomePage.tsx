import React from "react";
import { ScrollHero } from "../components/sections/ScrollHero";
import { FeatureStrip } from "../components/sections/FeatureStrip";
import { VirtualTryOn } from "../components/sections/VirtualTryOn";
import { BulkImageAssignment } from "../components/sections/BulkImageAssignment";
import { Challenge } from "../components/sections/Challenge";
import { ConnectedWorkflows } from "../components/sections/ConnectedWorkflows";
import { BusinessTypes } from "../components/sections/BusinessTypes";
import { ShowcaseScroll } from "../components/sections/ShowcaseScroll";
import { HomeFaq } from "../components/sections/HomeFaq";
import { HomeCta } from "../components/sections/HomeCta";

export const HomePage: React.FC = () => {
  return (
    <>
      <ScrollHero />
      <FeatureStrip />
      <ConnectedWorkflows />
      <VirtualTryOn />
      <BulkImageAssignment />
      <Challenge />
      <BusinessTypes />
      <ShowcaseScroll />
      <HomeFaq />
      <HomeCta />
    </>
  );
};
