import React, { useEffect, useRef, useState } from "react";
import { Box, Container, Button } from "@mui/material";
import { Play } from "lucide-react";
import { videoSectionStyles } from "./style";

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

const Theme41VideoSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <Box ref={ref} id="video" sx={videoSectionStyles.videoContainer}>
      <Container sx={videoSectionStyles.videoContent}>
        <Box
          component="h2"
          sx={{
            ...videoSectionStyles.sectionTitle.base,
            ...(isVisible && videoSectionStyles.sectionTitle.visible),
          }}
        >
          See the Vision
        </Box>
        <Box
          component="p"
          sx={{
            ...videoSectionStyles.sectionSubtitle.base,
            ...(isVisible && videoSectionStyles.sectionSubtitle.visible),
          }}
        >
          Watch the story behind the mission and the impact we're creating
          together
        </Box>
        <Box
          sx={{
            ...videoSectionStyles.videoThumbnail.base,
            ...(isVisible && videoSectionStyles.videoThumbnail.visible),
          }}
        >
          <Box sx={videoSectionStyles.thumbnailImage}>
            <Box sx={videoSectionStyles.playButtonContainer}>
              <Button sx={videoSectionStyles.playButton}>
                <Play />
              </Button>
              <Box component="span" sx={videoSectionStyles.playButtonLabel}>
                Click to watch the full story
              </Box>
            </Box>
          </Box>
          {/* Actual video embed would go here */}
        </Box>
      </Container>
    </Box>
  );
};

export default Theme41VideoSection;
