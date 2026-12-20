import React from "react";
import { Box, Typography } from "@mui/material";
const LogoIcon = () => (
  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
    <Box sx={{ width: 36, height: 36, borderRadius: 2, background: "linear-gradient(135deg,#7b2ff7,#f107a3)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 20 }}>E</Box>
    <Typography variant="h5" sx={{ fontWeight: 800 }}>Evofy</Typography>
  </Box>
);
export default LogoIcon;
