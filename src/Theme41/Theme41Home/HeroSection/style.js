import heroBg from "../../assets/hero-bg.jpg";

export const heroSectionStyles = {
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
  float: {
    "0%, 100%": {
      transform: "translateY(0px)",
    },
    "50%": {
      transform: "translateY(-20px)",
    },
  },
  heroContainer: {
    position: "relative",
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  parallaxBackground: {
    position: "absolute",
    inset: 0,
    zIndex: 0,
  },
  parallaxBackgroundImage: {
    position: "absolute",
    inset: 0,
    backgroundImage: `url(${heroBg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  },
  parallaxBackgroundOverlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(180deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.4) 50%, rgba(0, 0, 0, 0.6) 100%)",
  },
  heroContent: {
    position: "relative",
    zIndex: 10,
    padding: "128px 24px",
    margin: "0 auto",
    "@media (max-width: 768px)": {
      padding: "128px 24px",
    },
  },
  heroTitleWrapper: {
    maxWidth: "896px",
    margin: "0 auto",
    textAlign: "center",
  },
  heroTitle: {
    fontFamily: '"Playfair Display", serif',
    fontSize: "6rem",
    fontWeight: 700,
    color: "hsl(0 0% 98%)",
    margin: "0 0 24px 0",
    lineHeight: 1,
    animation: "fadeIn 0.6s ease-out",
    "@keyframes fadeIn": {
      "0%": {
        opacity: 0,
        transform: "translateY(20px)",
      },
      "100%": {
        opacity: 1,
        transform: "translateY(0)",
      },
    },
    "@media (max-width: 768px)": {
      fontSize: "3.5rem",
    },
  },
  heroTitleAccent: {
    background:
      "linear-gradient(135deg, hsl(40 90% 50%) 0%, hsl(35 85% 55%) 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    display: "block",
  },
  heroSubtitle: {
    fontFamily: '"Inter", sans-serif',
    fontSize: "1.5rem",
    color: "rgba(255, 255, 255, 0.9)",
    margin: "0 auto 48px auto",
    maxWidth: "768px",
    lineHeight: 1.625,
    fontWeight: 300,
    animation: "fadeIn 0.6s ease-out 0.2s both",
    "@keyframes fadeIn": {
      "0%": {
        opacity: 0,
        transform: "translateY(20px)",
      },
      "100%": {
        opacity: 1,
        transform: "translateY(0)",
      },
    },
    "@media (max-width: 768px)": {
      fontSize: "1.25rem",
    },
  },
  buttonGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "24px",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 0,
    "@media (min-width: 640px)": {
      flexDirection: "row",
    },
  },
  ctaButton: {
    background: "hsl(0 0% 98%)",
    color: "hsl(220 40% 20%)",
    padding: "16px 32px",
    fontSize: "1.125rem",
    fontWeight: 600,
    borderRadius: "9999px",
    textTransform: "none",
    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
    transition: "all 0.3s ease",
    minWidth: "200px",
    animation: "fadeIn 0.6s ease-out 0.4s both",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    "&:hover": {
      background: "rgba(255, 255, 255, 0.95)",
      transform: "translateY(-2px)",
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.15)",
    },
    "& svg": {
      marginLeft: "8px",
      transition: "transform 0.3s ease",
    },
    "&:hover svg": {
      transform: "translateX(4px)",
    },
    "@keyframes fadeIn": {
      "0%": {
        opacity: 0,
        transform: "translateY(20px)",
      },
      "100%": {
        opacity: 1,
        transform: "translateY(0)",
      },
    },
  },
  watchVideoButton: {
    background: "transparent",
    color: "hsl(0 0% 98%)",
    border: "2px solid hsl(0 0% 98%)",
    padding: "16px 32px",
    fontSize: "1.125rem",
    fontWeight: 600,
    borderRadius: "9999px",
    textTransform: "none",
    transition: "all 0.3s ease",
    minWidth: "200px",
    animation: "fadeIn 0.6s ease-out 0.6s both",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    "&:hover": {
      background: "hsl(0 0% 98%)",
      color: "hsl(220 40% 20%)",
      transform: "translateY(-2px)",
    },
    "& svg": {
      marginRight: "8px",
    },
    "@keyframes fadeIn": {
      "0%": {
        opacity: 0,
        transform: "translateY(20px)",
      },
      "100%": {
        opacity: 1,
        transform: "translateY(0)",
      },
    },
  },
  scrollIndicator: {
    position: "absolute",
    bottom: "32px",
    left: "50%",
    transform: "translateX(-50%)",
    animation: "float 6s ease-in-out infinite",
    "@keyframes float": {
      "0%, 100%": {
        transform: "translateY(0px)",
      },
      "50%": {
        transform: "translateY(-20px)",
      },
    },
  },
  scrollIndicatorInner: {
    width: "24px",
    height: "40px",
    border: "2px solid rgba(255, 255, 255, 0.3)",
    borderRadius: "9999px",
    display: "flex",
    justifyContent: "center",
    paddingTop: "8px",
    "&::before": {
      content: '""',
      width: "4px",
      height: "12px",
      backgroundColor: "hsl(40 90% 50%)",
      borderRadius: "9999px",
      animation: "pulse 2s infinite",
    },
    "@keyframes pulse": {
      "0%, 100%": {
        opacity: 1,
      },
      "50%": {
        opacity: 0.5,
      },
    },
  },
};
