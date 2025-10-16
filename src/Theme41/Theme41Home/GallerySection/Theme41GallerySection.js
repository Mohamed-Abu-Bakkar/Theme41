import React, { useEffect, useRef, useState } from "react";
import { Box, Container } from "@mui/material";
import { gallerySectionStyles } from "./style";
import initiative1 from "../../assets/initiative-1.jpg";
import initiative2 from "../../assets/initiative-2.jpg";
import initiative3 from "../../assets/initiative-3.jpg";
import heroBg from "../../assets/hero-bg.jpg";

// useScrollAnimation Hook
const useScrollAnimation = (threshold = 0.1) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold }
    );

    const currentRef = ref.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [threshold]);

  return { ref, isVisible };
};

const images = [
  { src: initiative1, title: "Innovation Hub" },
  { src: initiative2, title: "Speaking Engagement" },
  { src: initiative3, title: "Sustainable Growth" },
  { src: heroBg, title: "Leadership" },
];

const Theme41GallerySection = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <Box ref={ref} id="gallery" sx={gallerySectionStyles.galleryContainer}>
      <Container sx={gallerySectionStyles.galleryContent}>
        <Box
          sx={{
            ...gallerySectionStyles.headerWrapper.base,
            ...(isVisible
              ? gallerySectionStyles.headerWrapper.visible
              : gallerySectionStyles.headerWrapper.hidden),
          }}
        >
          <Box component="h2" sx={gallerySectionStyles.sectionTitle}>
            Moments that{" "}
            <Box component="span" sx={gallerySectionStyles.titleAccent}>
              Matter
            </Box>
          </Box>
          <Box component="p" sx={gallerySectionStyles.sectionSubtitle}>
            A visual journey through the milestones and memories
          </Box>
        </Box>
        <Box sx={gallerySectionStyles.galleryGrid}>
          {images.map((image, index) => (
            <Box
              key={image.title}
              sx={{
                ...gallerySectionStyles.galleryItem.base,
                ...(isVisible
                  ? {
                      ...gallerySectionStyles.galleryItem.visible,
                      transitionDelay: `${index * 100}ms`,
                    }
                  : gallerySectionStyles.galleryItem.hidden),
              }}
            >
              <Box sx={gallerySectionStyles.imageWrapper}>
                <Box component="img" src={image.src} alt={image.title} />
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

export default Theme41GallerySection;
