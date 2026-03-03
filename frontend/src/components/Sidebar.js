import React from "react";
import { Drawer, List, ListItem, ListItemText } from "@mui/material";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 240,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: 240,
          background: "#111827",
          color: "white"
        }
      }}
    >
      <List>
        <ListItem button component={Link} to="/">
          <ListItemText primary="Overview" />
        </ListItem>
        <ListItem button component={Link} to="/predictor">
          <ListItemText primary="Call Drop Predictor" />
        </ListItem>
        <ListItem button component={Link} to="/heatmap">
          <ListItemText primary="Coverage Heatmap" />
        </ListItem>
        <ListItem button component={Link} to="/anomaly">
          <ListItemText primary="Anomaly Detection" />
        </ListItem>
        <ListItem button component={Link} to="/explainability">
          <ListItemText primary="AI Explainability" />
        </ListItem>
      </List>
    </Drawer>
  );
};

export default Sidebar;