import React, { useState, useEffect } from "react";
import { Box, Button, IconButton } from "@mui/material";
import { Menu, X } from "lucide-react";
import { navbarStyles } from "./style";

const navItems = [
  { label: "Home", href: "#hero" },
  { label: "Story", href: "#story" },
  { label: "Initiatives", href: "#initiatives" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const Theme41Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <>
      <Box
        component="nav"
        sx={{
          ...navbarStyles.navbar,
          ...(isScrolled && navbarStyles.navbarScrolled),
        }}
      >
        <Box sx={navbarStyles.navbarContainer}>
          {/* Logo */}
          <Box
            component="a"
            sx={navbarStyles.logo}
            onClick={() => scrollToSection("#hero")}
          >
            Visionary
          </Box>

          {/* Desktop Navigation */}
          <Box sx={navbarStyles.navLinks}>
            {navItems.map((item) => (
              <Box
                key={item.label}
                component="a"
                sx={navbarStyles.navLink}
                onClick={() => scrollToSection(item.href)}
              >
                {item.label}
              </Box>
            ))}
            <Button sx={navbarStyles.ctaButton}>Get Started</Button>
          </Box>

          {/* Mobile Menu Button */}
          <IconButton
            sx={navbarStyles.mobileMenuButton}
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu />
          </IconButton>
        </Box>
      </Box>

      {/* Mobile Overlay */}
      <Box
        sx={{
          ...navbarStyles.mobileOverlay,
          ...(mobileMenuOpen && navbarStyles.mobileOverlayOpen),
        }}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Mobile Menu */}
      <Box
        sx={{
          ...navbarStyles.mobileMenu,
          ...(mobileMenuOpen && navbarStyles.mobileMenuOpen),
        }}
      >
        <IconButton
          sx={navbarStyles.closeButton}
          onClick={() => setMobileMenuOpen(false)}
        >
          <X />
        </IconButton>

        <Box sx={navbarStyles.mobileNavLinks}>
          {navItems.map((item) => (
            <Box
              key={item.label}
              component="a"
              sx={navbarStyles.mobileNavLink}
              onClick={() => scrollToSection(item.href)}
            >
              {item.label}
            </Box>
          ))}
          <Button sx={navbarStyles.mobileCTAButton}>Get Started</Button>
        </Box>
      </Box>
    </>
  );
};

export default Theme41Navbar;
