export const gallerySectionStyles = {
  fadeIn: {
    "0%": {
      opacity: 0,
      transform: "scale(0.95)",
    },
    "100%": {
      opacity: 1,
      transform: "scale(1)",
    },
  },
  galleryContainer: {
    padding: "5px 16px 30px 16px",
    backgroundColor: "#f9fafb",
    position: "relative",
    zIndex: 1,
    "@media (max-width: 768px)": {
      padding: "5px 16px 16px 16px",
      gap: "2px",
    },
  },
  galleryContent: {
    maxWidth: "1280px",
    margin: "0 auto",
  },
  sectionTitle: {
    fontFamily: '"Playfair Display", serif',
    fontSize: "3rem",
    fontWeight: 700,
    textAlign: "center",
    margin: "0 0 16px 0",
    color: "#1e293b",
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
  headerWrapper: {
    base: {
      textAlign: "center",
      marginBottom: "80px",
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
  imageOverlay: {
    position: "absolute",
    inset: 0,
    background:
      "linear-gradient(180deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0.3) 100%)",
    opacity: 0.7,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  imageTitle: {
    fontSize: "1.875rem",
    fontWeight: 700,
    color: "hsl(0 0% 98%)",
  },
  imageWrapper: {
    position: "relative",
    overflow: "hidden",
    borderRadius: "16px",
    boxShadow: "0 20px 60px -10px hsl(220 40% 20% / 0.3)",
    aspectRatio: "4/3",
    "& img": {
      width: "100%",
      height: "100%",
      objectFit: "cover",
    },
  },
  sectionSubtitle: {
    fontFamily: '"Inter", sans-serif',
    fontSize: "1.25rem",
    color: "#64748b",
    textAlign: "center",
    margin: "0 auto 64px",
    maxWidth: "768px",
    "@media (max-width: 768px)": {
      fontSize: "1rem",
      marginBottom: "48px",
    },
  },
  galleryGrid: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "28px",
    paddingBottom: "80px",
    "@media (min-width: 768px)": {
      gridTemplateColumns: "repeat(2, 1fr)",
    },
  },
  galleryItem: {
    base: {
      position: "relative",
      overflow: "hidden",
      borderRadius: "16px",
      transition: "all 0.7s ease",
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
};
