import React from "react";
import { HomeContainer } from "./style";
import HeroSection from "./HeroSection";
import StorySection from "./StorySection";
import InitiativesSection from "./InitiativesSection";
import VideoSection from "./VideoSection";
import GallerySection from "./GallerySection";
import ContactSection from "./ContactSection";

const Theme41Home = () => {
  return (
    <HomeContainer>
      <HeroSection />
      <StorySection />
      <InitiativesSection />
      <VideoSection />
      <GallerySection />
      <ContactSection />
    </HomeContainer>
  );
};

export default Theme41Home;
