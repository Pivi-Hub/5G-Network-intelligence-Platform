import React from "react";
import { AppBar, Toolbar, Typography } from "@mui/material";

const Topbar = () => {
  return (
    <AppBar position="static" sx={{ background: "#1e293b" }}>
      <Toolbar>
        <Typography variant="h6">
          5G Network Intelligence Suite
        </Typography>
      </Toolbar>
    </AppBar>
  );
};

export default Topbar;