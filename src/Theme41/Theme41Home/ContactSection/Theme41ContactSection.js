import React, { useEffect, useRef, useState } from "react";
import { Box, Container, Button, IconButton } from "@mui/material";
import { Mail, Linkedin, Twitter, Instagram } from "lucide-react";
import { contactSectionStyles } from "./style";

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

const socialLinks = [
  { icon: Linkedin, label: "LinkedIn", href: "#" },
  { icon: Twitter, label: "Twitter", href: "#" },
  { icon: Instagram, label: "Instagram", href: "#" },
];

const Theme41ContactSection = () => {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <Box ref={ref} id="contact" sx={contactSectionStyles.contactContainer}>
      {/* SVG Pattern Overlay */}
      <Box sx={contactSectionStyles.patternOverlay} />

      <Container sx={contactSectionStyles.contactContent}>
        <Box
          sx={{
            ...contactSectionStyles.contentWrapper.base,
            ...(isVisible
              ? contactSectionStyles.contentWrapper.visible
              : contactSectionStyles.contentWrapper.hidden),
          }}
        >
          <Box component="h2" sx={contactSectionStyles.sectionTitle}>
            Let's{" "}
            <Box component="span" sx={contactSectionStyles.titleAccent}>
              Connect
            </Box>
          </Box>
          <Box component="p" sx={contactSectionStyles.sectionDescription}>
            Whether you're looking to collaborate, seeking mentorship, or simply
            want to connect, I'd love to hear from you.
          </Box>
          <Button sx={contactSectionStyles.contactButton}>
            <Mail style={{ marginRight: "8px" }} />
            Get in Touch
          </Button>

          <Box
            sx={{
              ...contactSectionStyles.socialLinksContainer.base,
              ...(isVisible &&
                contactSectionStyles.socialLinksContainer.visible),
            }}
          >
            {socialLinks.map((link, index) => {
              const Icon = link.icon;
              return (
                <IconButton
                  key={link.label}
                  href={link.href}
                  aria-label={link.label}
                  sx={{
                    ...contactSectionStyles.socialIconButton.base,
                    ...(isVisible
                      ? {
                          ...contactSectionStyles.socialIconButton.visible,
                          transitionDelay: `${400 + index * 100}ms`,
                        }
                      : contactSectionStyles.socialIconButton.hidden),
                  }}
                >
                  <Icon />
                </IconButton>
              );
            })}
          </Box>

          <Box sx={contactSectionStyles.footer}>
            <Box component="p" sx={contactSectionStyles.footerText}>
              © 2025 All rights reserved. Built with passion and purpose.
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Theme41ContactSection;
