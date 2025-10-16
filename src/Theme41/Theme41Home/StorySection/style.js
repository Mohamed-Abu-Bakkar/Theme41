export const storySectionStyles = {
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
  storyContainer: {
    padding: "128px 16px",
    backgroundColor: "hsl(0 0% 100%)",
    position: "relative",
    overflow: "hidden",
    "@media (max-width: 768px)": {
      padding: "80px 16px",
    },
  },
  storyContent: {
    maxWidth: "1280px",
    margin: "0 auto",
  },
  sectionTitle: {
    fontFamily: '"Playfair Display", serif',
    fontSize: "3rem",
    fontWeight: 700,
    margin: "0 0 32px 0",
    color: "hsl(220 25% 15%)",
    "& span": {
      background: "linear-gradient(135deg, hsl(40 90% 50%) 0%, hsl(35 85% 55%) 100%)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      backgroundClip: "text",
    },
    "@media (max-width: 768px)": {
      fontSize: "1.875rem",
    },
  },
  storyText: {
    fontFamily: '"Inter", sans-serif',
    fontSize: "1.125rem",
    color: "hsl(220 15% 45%)",
    lineHeight: 1.7,
    margin: "0 0 24px 0",
    "&:last-child": {
      marginBottom: 0,
    },
  },
  parallaxShape: {
    position: "absolute",
    top: 0,
    right: 0,
    width: "50%",
    height: "100%",
    background:
      "linear-gradient(135deg, hsl(220 40% 20%) 0%, hsl(240 35% 25%) 50%, hsl(220 45% 35%) 100%)",
    opacity: 0.05,
  },
  storyGrid: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "64px",
    alignItems: "center",
    "@media (min-width: 768px)": {
      gridTemplateColumns: "1fr 1fr",
    },
  },
  imageColumn: {
    base: {
      position: "relative",
      transition: "all 1s ease",
      opacity: 0,
      transform: "translateX(-48px)",
    },
    visible: {
      opacity: 1,
      transform: "translateX(0)",
    },
  },
  imageWrapper: {
    position: "relative",
  },
  imageBackground: {
    position: "absolute",
    top: "-32px",
    left: "-32px",
    width: "100%",
    height: "100%",
    background: "linear-gradient(135deg, hsl(40 90% 50%) 0%, hsl(35 85% 55%) 100%)",
    opacity: 0.2,
    borderRadius: "16px",
  },
  storyImage: {
    position: "relative",
    borderRadius: "16px",
    boxShadow: "0 20px 60px -10px hsl(220 40% 20% / 0.3)",
    width: "100%",
    objectFit: "cover",
    aspectRatio: "4 / 5",
  },
  contentColumn: {
    base: {
      transition: "all 1s ease",
      transitionDelay: "0.3s",
      opacity: 0,
      transform: "translateX(48px)",
    },
    visible: {
      opacity: 1,
      transform: "translateX(0)",
    },
  },
  storyContentWrapper: {
    marginBottom: "48px",
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "32px",
    marginTop: "48px",
  },
  statItem: {
    textAlign: "center",
  },
  statValue: {
    fontSize: "2.5rem",
    fontWeight: 700,
    background: "linear-gradient(135deg, hsl(40 90% 50%) 0%, hsl(35 85% 55%) 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    marginBottom: "8px",
  },
  statLabel: {
    fontSize: "0.875rem",
    color: "hsl(220 15% 45%)",
  },
};
