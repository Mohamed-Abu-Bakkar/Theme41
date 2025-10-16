import React from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { theme } from "./style";
import Theme41Home from "./Theme41Home";
import Theme41NavBar from "./Theme41Navbar";
// import Theme41Footer from "./Theme41Footer";


const Theme41 = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Theme41Home />
      {/* <Theme41Footer /> */}
      <Theme41NavBar />
    </ThemeProvider>
  );
};

export default Theme41;
