import React, { useEffect, useState } from "react";
import { Box, Container, Button } from "@mui/material";
import { ArrowRight, Play } from "lucide-react";
import { heroSectionStyles } from "./style";

// useParallax Hook
const useParallax = (speed = 0.5) => {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setOffset(window.pageYOffset * speed);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [speed]);

  return offset;
};

const Theme41HeroSection = () => {
  const offset = useParallax(0.5);

  return (
    <Box id="hero" sx={heroSectionStyles.heroContainer}>
      {/* Parallax Background */}
      <Box
        sx={heroSectionStyles.parallaxBackground}
        style={{ transform: `translateY(${offset}px)` }}
      >
        <Box sx={heroSectionStyles.parallaxBackgroundImage} />
        <Box sx={heroSectionStyles.parallaxBackgroundOverlay} />
      </Box>

      {/* Content */}
      <Container sx={heroSectionStyles.heroContent}>
        <Box sx={heroSectionStyles.heroTitleWrapper}>
          <Box component="h1" sx={heroSectionStyles.heroTitle}>
            Building Tomorrow's
            <Box component="span" sx={heroSectionStyles.heroTitleAccent}>
              Vision Today
            </Box>
          </Box>
          <Box component="p" sx={heroSectionStyles.heroSubtitle}>
            Entrepreneur • Innovator • Visionary Leader
          </Box>
          <Box sx={heroSectionStyles.buttonGroup}>
            <Button sx={heroSectionStyles.ctaButton}>
              Explore My Story
              <ArrowRight />
            </Button>
            <Button sx={heroSectionStyles.watchVideoButton}>
              <Play />
              Watch Video
            </Button>
          </Box>
        </Box>
      </Container>

      {/* Scroll Indicator */}
      <Box sx={heroSectionStyles.scrollIndicator}>
        <Box sx={heroSectionStyles.scrollIndicatorInner} />
      </Box>
    </Box>
  );
};

export default Theme41HeroSection;
