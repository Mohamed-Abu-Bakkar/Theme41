export const initiativesSectionStyles = {
  fadeIn: {
    "0%": {
      opacity: 0,
      transform: "translateY(20px)",
    },
    "100%": {
      opacity: 1,
      transform: "translateY(0)",
    },
  },
  initiativesContainer: {
    padding: "80px 16px",
    background: "linear-gradient(to bottom, #ffffff, #f3f4f6)",
    "@media (min-width: 768px)": {
      padding: "128px 32px",
    },
  },
  initiativesContent: {
    maxWidth: "1280px",
    margin: "0 auto",
  },
  sectionTitle: {
    base: {
      fontFamily: '"Playfair Display", serif',
      fontSize: "3rem",
      fontWeight: 700,
      textAlign: "center",
      margin: "0 0 24px 0",
      transition: "all 1s ease",
      "@media (max-width: 768px)": {
        fontSize: "1.875rem",
      },
    },
    visible: {
      opacity: 1,
      transform: "translateY(0)",
    },
    hidden: {
      opacity: 0,
      transform: "translateY(32px)",
    },
  },
  titleAccent: {
    background:
      "linear-gradient(135deg, hsl(40 90% 50%) 0%, hsl(35 85% 55%) 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },
  headerWrapper: {
    textAlign: "center",
    marginBottom: "80px",
  },
  sectionSubtitle: {
    base: {
      fontFamily: '"Inter", sans-serif',
      fontSize: "1.25rem",
      color: "hsl(220 15% 45%)",
      textAlign: "center",
      margin: "0 auto",
      maxWidth: "512px",
      transition: "all 1s ease",
      transitionDelay: "0.2s",
      "@media (max-width: 768px)": {
        fontSize: "1rem",
      },
    },
    visible: {
      opacity: 1,
      transform: "translateY(0)",
    },
    hidden: {
      opacity: 0,
      transform: "translateY(32px)",
    },
  },
  initiativesGrid: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "32px",
    "@media (min-width: 768px)": {
      gridTemplateColumns: "repeat(3, 1fr)",
    },
  },
  initiativeCard: {
    base: {
      position: "relative",
      overflow: "hidden",
      borderRadius: "16px",
      transition: "all 0.7s ease",
      cursor: "pointer",
      backgroundColor: "hsl(0 0% 100%)",
      border: 0,
      boxShadow: "0 20px 60px -10px hsl(220 40% 20% / 0.3)",
      height: "100%",
      "&:hover": {
        boxShadow: "0 0 40px hsl(40 90% 50% / 0.3)",
      },
    },
    visible: {
      opacity: 1,
      transform: "translateY(0)",
    },
    hidden: {
      opacity: 0,
      transform: "translateY(48px)",
    },
  },
  imageContainer: {
    width: "100%",
    height: 0,
    paddingBottom: "75%",
    overflow: "hidden",
    position: "relative",
    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      transition: "transform 0.7s ease",
      position: "absolute",
      top: 0,
      left: 0,
    },
    "&:hover img": {
      transform: "scale(1.1)",
    },
  },
  iconOverlay: {
    position: "absolute",
    top: "24px",
    left: "24px",
    width: "56px",
    height: "56px",
    borderRadius: "12px",
    backgroundColor: "hsl(40 90% 50%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 0 40px hsl(40 90% 50% / 0.3)",
    "& svg": {
      width: "28px",
      height: "28px",
      color: "hsl(220 40% 20%)",
    },
  },
  styledCardContent: {
    padding: "32px",
  },
  initiativeTitle: {
    fontFamily: '"Playfair Display", serif',
    fontSize: "1.5rem",
    fontWeight: 700,
    margin: "0 0 16px 0",
    transition: "color 0.3s ease",
  },
  initiativeTitleHover: {
    color: "hsl(40 90% 50%)",
  },
  initiativeDescription: {
    fontFamily: '"Inter", sans-serif',
    fontSize: "1rem",
    color: "hsl(220 15% 45%)",
    lineHeight: 1.625,
    margin: 0,
  },
};
