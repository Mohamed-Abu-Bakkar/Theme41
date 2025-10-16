export const contactSectionStyles = {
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
  contactContainer: {
    padding: "128px 16px",
    background:
      "linear-gradient(135deg, hsl(220 40% 20%) 0%, hsl(240 35% 25%) 50%, hsl(220 45% 35%) 100%)",
    position: "relative",
    overflow: "hidden",
    "@media (min-width: 768px)": {
      padding: "128px 32px",
    },
  },
  contactContent: {
    maxWidth: "896px",
    margin: "0 auto",
    textAlign: "center",
  },
  sectionTitle: {
    fontFamily: '"Playfair Display", serif',
    fontSize: "3rem",
    fontWeight: 700,
    margin: "0 0 32px 0",
    color: "hsl(0 0% 98%)",
    "@media (max-width: 768px)": {
      fontSize: "1.875rem",
    },
  },
  titleAccent: {
    background:
      "linear-gradient(135deg, hsl(40 90% 50%) 0%, hsl(35 85% 55%) 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },
  patternOverlay: {
    position: "absolute",
    inset: 0,
    backgroundImage:
      'url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMzLjMxNCAwIDYgMi42ODYgNiA2cy0yLjY4NiA2LTYgNi02LTIuNjg2LTYtNiAyLjY4Ni02IDYtNiIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMSkiLz48L2c+PC9zdmc+")',
    opacity: 0.3,
  },
  contentWrapper: {
    base: {
      maxWidth: "896px",
      margin: "0 auto",
      textAlign: "center",
      transition: "all 1s ease",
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
  sectionDescription: {
    fontFamily: '"Inter", sans-serif',
    fontSize: "1.25rem",
    color: "rgba(255, 255, 255, 0.9)",
    margin: "0 auto 48px",
    maxWidth: "768px",
    lineHeight: 1.625,
  },
  contactButton: {
    background: "hsl(0 0% 98%)",
    color: "hsl(220 40% 20%)",
    padding: "12px 32px",
    fontSize: "1.125rem",
    fontWeight: 600,
    borderRadius: "9999px",
    textTransform: "none",
    marginBottom: "64px",
    boxShadow:
      "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)",
    transition: "all 0.3s ease",
    "&:hover": {
      background: "rgba(255, 255, 255, 0.95)",
      transform: "translateY(-4px)",
      boxShadow:
        "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
    },
    "& svg": {
      marginRight: "8px",
      width: "20px",
      height: "20px",
    },
  },
  socialLinksContainer: {
    base: {
      display: "flex",
      justifyContent: "center",
      gap: "16px",
      marginBottom: "64px",
    },
    visible: {
      animation: "fadeIn 0.6s ease-out 0.6s forwards",
      opacity: 0,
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
  },
  socialIconButton: {
    base: {
      width: "56px",
      height: "56px",
      borderRadius: "50%",
      backgroundColor: "rgba(255, 255, 255, 0.1)",
      color: "hsl(0 0% 98%)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "all 0.3s ease",
      margin: "0 12px",
      "&:hover": {
        backgroundColor: "hsl(40 90% 50%)",
        transform: "scale(1.1)",
        boxShadow: "0 0 40px hsl(40 90% 50% / 0.3)",
      },
      "& svg": {
        width: "24px",
        height: "24px",
      },
    },
    visible: {
      opacity: 1,
      transform: "scale(1)",
    },
    hidden: {
      opacity: 0,
      transform: "scale(0)",
    },
  },
  footer: {
    paddingTop: "32px",
    borderTop: "1px solid rgba(255, 255, 255, 0.2)",
    textAlign: "center",
  },
  footerText: {
    fontFamily: '"Inter", sans-serif',
    fontSize: "0.875rem",
    color: "rgba(255, 255, 255, 0.6)",
    margin: 0,
  },
};
