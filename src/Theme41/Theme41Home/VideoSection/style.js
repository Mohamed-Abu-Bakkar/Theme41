export const videoSectionStyles = {
  scaleIn: {
    "0%": {
      opacity: 0,
      transform: "scale(0.9)",
    },
    "100%": {
      opacity: 1,
      transform: "scale(1)",
    },
  },
  videoContainer: {
    padding: "128px 16px",
    backgroundColor: "hsl(0 0% 100%)",
    position: "relative",
    overflow: "hidden",
    "&::before": {
      content: '""',
      position: "absolute",
      inset: 0,
      background:
        "linear-gradient(135deg, hsl(220 40% 20%) 0%, hsl(240 35% 25%) 50%, hsl(220 45% 35%) 100%)",
      opacity: 0.05,
    },
    "@media (max-width: 768px)": {
      padding: "80px 16px",
    },
  },
  videoContent: {
    maxWidth: "1280px",
    margin: "0 auto",
    textAlign: "center",
  },
  sectionTitle: {
    base: {
      fontFamily: '"Playfair Display", serif',
      fontSize: "3rem",
      fontWeight: 700,
      color: "hsl(220 25% 15%)",
      margin: "0 0 24px 0",
      "@media (max-width: 768px)": {
        fontSize: "1.875rem",
      },
    },
    visible: {
      animation: "scaleIn 0.6s ease-out forwards",
      opacity: 0,
      "@keyframes scaleIn": {
        "0%": {
          opacity: 0,
          transform: "scale(0.9)",
        },
        "100%": {
          opacity: 1,
          transform: "scale(1)",
        },
      },
    },
  },
  sectionSubtitle: {
    base: {
      fontFamily: '"Inter", sans-serif',
      fontSize: "1.25rem",
      color: "hsl(220 15% 45%)",
      margin: "0 auto 64px",
      maxWidth: "512px",
      "@media (max-width: 768px)": {
        fontSize: "1rem",
        marginBottom: "48px",
      },
    },
    visible: {
      animation: "scaleIn 0.6s ease-out 0.2s forwards",
      opacity: 0,
      "@keyframes scaleIn": {
        "0%": {
          opacity: 0,
          transform: "scale(0.9)",
        },
        "100%": {
          opacity: 1,
          transform: "scale(1)",
        },
      },
    },
  },
  videoThumbnail: {
    base: {
      position: "relative",
      maxWidth: "896px",
      margin: "0 auto",
      borderRadius: "16px",
      overflow: "hidden",
      boxShadow: "0 25px 50px -12px rgb(0 0 0 / 0.25)",
    },
    visible: {
      animation: "scaleIn 0.8s ease-out 0.4s forwards",
      opacity: 0,
      "@keyframes scaleIn": {
        "0%": {
          opacity: 0,
          transform: "scale(0.9)",
        },
        "100%": {
          opacity: 1,
          transform: "scale(1)",
        },
      },
    },
  },
  thumbnailImage: {
    width: "100%",
    height: "480px",
    background:
      "linear-gradient(135deg, hsl(220 40% 20%) 0%, hsl(240 35% 25%) 50%, hsl(220 45% 35%) 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    "@media (max-width: 768px)": {
      height: "256px",
    },
  },
  playButtonContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "24px",
  },
  playButton: {
    width: "96px",
    height: "96px",
    borderRadius: "50%",
    backgroundColor: "hsl(0 0% 98%)",
    color: "hsl(220 40% 20%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow:
      "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    transition: "all 0.3s ease",
    minWidth: "96px",
    padding: 0,
    "&:hover": {
      backgroundColor: "rgba(255, 255, 255, 0.95)",
      transform: "scale(1.1)",
      boxShadow:
        "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
    },
    "& svg": {
      width: "40px",
      height: "40px",
      marginLeft: "4px",
    },
  },
  playButtonLabel: {
    fontFamily: '"Inter", sans-serif',
    fontSize: "1.125rem",
    color: "hsl(0 0% 98%)",
    fontWeight: 500,
  },
};
