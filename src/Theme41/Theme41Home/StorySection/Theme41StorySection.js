import React, { useEffect, useRef, useState } from "react";
import { Box, Container } from "@mui/material";
import { storySectionStyles } from "./style";
import storyImage from "../../assets/story-image.jpg";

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

const Theme41StorySection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);
  const offset = useParallax(0.3);

  return (
    <Box ref={ref} id="story" sx={storySectionStyles.storyContainer}>
      {/* Parallax Background Shape */}
      <Box
        sx={storySectionStyles.parallaxShape}
        style={{ transform: `translateY(${offset}px)` }}
      />

      <Container sx={storySectionStyles.storyContent}>
        <Box sx={storySectionStyles.storyGrid}>
          {/* Image Column */}
          <Box
            sx={{
              ...storySectionStyles.imageColumn.base,
              ...(isVisible ? storySectionStyles.imageColumn.visible : {}),
            }}
          >
            <Box sx={storySectionStyles.imageWrapper}>
              <Box sx={storySectionStyles.imageBackground} />
              <Box
                component="img"
                src={storyImage}
                alt="Entrepreneur portrait"
                sx={storySectionStyles.storyImage}
              />
            </Box>
          </Box>

          {/* Content Column */}
          <Box
            sx={{
              ...storySectionStyles.contentColumn.base,
              ...(isVisible ? storySectionStyles.contentColumn.visible : {}),
            }}
          >
            <Box component="h2" sx={storySectionStyles.sectionTitle}>
              My <Box component="span">Story</Box>
            </Box>
            <Box sx={storySectionStyles.storyContentWrapper}>
              <Box component="p" sx={storySectionStyles.storyText}>
                From humble beginnings to leading innovative ventures, my
                journey has been defined by an unwavering commitment to
                excellence and a passion for transforming ideas into reality.
              </Box>
              <Box component="p" sx={storySectionStyles.storyText}>
                Over the past decade, I've built multiple successful
                enterprises, mentored hundreds of aspiring entrepreneurs, and
                contributed to groundbreaking initiatives that shape the future
                of business and technology.
              </Box>
              <Box component="p" sx={storySectionStyles.storyText}>
                My approach combines strategic thinking with hands-on execution,
                always driven by the belief that true innovation comes from
                understanding both the big picture and the smallest details.
              </Box>
            </Box>

            {/* Stats */}
            <Box sx={storySectionStyles.statsGrid}>
              {[
                { value: "15+", label: "Years Experience" },
                { value: "50+", label: "Companies Built" },
                { value: "10K+", label: "Lives Impacted" },
              ].map((stat) => (
                <Box key={stat.label} sx={storySectionStyles.statItem}>
                  <Box sx={storySectionStyles.statValue}>{stat.value}</Box>
                  <Box sx={storySectionStyles.statLabel}>{stat.label}</Box>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Theme41StorySection;
