import React from "react";
import { Box, Container } from "@mui/material";
import { footerStyles } from "./style";

const Theme41Footer = () => {
  return (
    <Box sx={footerStyles.footerContainer}>
      <Container sx={footerStyles.footerContent}>
        <Box component="p" sx={footerStyles.footerText}>
          © {new Date().getFullYear()} Theme41. All rights reserved.
        </Box>
      </Container>
    </Box>
  );
};

export default Theme41Footer;
