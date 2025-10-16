import React, { useState, useEffect, useRef } from "react";
import { Box, Container, Card, CardContent } from "@mui/material";
import {
  Rocket as RocketIcon,
  Users as UsersIcon,
  Leaf as LeafIcon,
} from "lucide-react";
import { initiativesSectionStyles } from "./style";

// Import your images
import initiative1 from "../../assets/initiative-1.jpg";
import initiative2 from "../../assets/initiative-2.jpg";
import initiative3 from "../../assets/initiative-3.jpg";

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

const initiatives = [
  {
    title: "Tech Ventures",
    description:
      "Building cutting-edge technology companies that solve real-world problems and create lasting impact.",
    icon: RocketIcon,
    image: initiative1,
  },
  {
    title: "Mentorship Program",
    description:
      "Empowering the next generation of entrepreneurs through hands-on guidance and strategic support.",
    icon: UsersIcon,
    image: initiative2,
  },
  {
    title: "Sustainable Innovation",
    description:
      "Pioneering eco-friendly business solutions that balance profitability with environmental responsibility.",
    icon: LeafIcon,
    image: initiative3,
  },
];

const Theme41InitiativesSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <Box
      ref={ref}
      id="initiatives"
      sx={initiativesSectionStyles.initiativesContainer}
    >
      <Container sx={initiativesSectionStyles.initiativesContent}>
        <Box sx={initiativesSectionStyles.headerWrapper}>
          <Box
            component="h2"
            sx={{
              ...initiativesSectionStyles.sectionTitle.base,
              ...(isVisible
                ? initiativesSectionStyles.sectionTitle.visible
                : initiativesSectionStyles.sectionTitle.hidden),
            }}
          >
            Key{" "}
            <Box component="span" sx={initiativesSectionStyles.titleAccent}>
              Initiatives
            </Box>
          </Box>
          <Box
            component="p"
            sx={{
              ...initiativesSectionStyles.sectionSubtitle.base,
              ...(isVisible
                ? initiativesSectionStyles.sectionSubtitle.visible
                : initiativesSectionStyles.sectionSubtitle.hidden),
            }}
          >
            Driving change through innovative projects and strategic
            partnerships
          </Box>
        </Box>
        <Box sx={initiativesSectionStyles.initiativesGrid}>
          {initiatives.map((initiative, index) => {
            const Icon = initiative.icon;
            const isHovered = hoveredCard === index;
            return (
              <Card
                key={initiative.title}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                sx={{
                  ...initiativesSectionStyles.initiativeCard.base,
                  ...(isVisible
                    ? {
                        ...initiativesSectionStyles.initiativeCard.visible,
                        transitionDelay: `${index * 150}ms`,
                      }
                    : initiativesSectionStyles.initiativeCard.hidden),
                }}
              >
                <Box sx={initiativesSectionStyles.imageContainer}>
                  <Box
                    component="img"
                    src={initiative.image}
                    alt={initiative.title}
                  />
                  <Box sx={initiativesSectionStyles.iconOverlay}>
                    <Icon />
                  </Box>
                </Box>
                <CardContent sx={initiativesSectionStyles.styledCardContent}>
                  <Box
                    component="h3"
                    sx={{
                      ...initiativesSectionStyles.initiativeTitle,
                      ...(isHovered &&
                        initiativesSectionStyles.initiativeTitleHover),
                    }}
                  >
                    {initiative.title}
                  </Box>
                  <Box
                    component="p"
                    sx={initiativesSectionStyles.initiativeDescription}
                  >
                    {initiative.description}
                  </Box>
                </CardContent>
              </Card>
            );
          })}
        </Box>
      </Container>
    </Box>
  );
};

export default Theme41InitiativesSection;
