import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Box } from "@mui/material";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Overview from "./pages/Overview";
import Predictor from "./pages/Predictor";
import Heatmap from "./pages/Heatmap";
import Anomaly from "./pages/Anomaly";
import Explainability from "./pages/Explainability";

function App() {
  return (
    <Router>
      <Box sx={{ display: "flex", height: "100vh" }}>
        <Sidebar />
        <Box sx={{ flexGrow: 1, background: "#0f172a" }}>
          <Topbar />
          <Box sx={{ p: 3 }}>
            <Routes>
              <Route path="/" element={<Overview />} />
              <Route path="/predictor" element={<Predictor />} />
              <Route path="/heatmap" element={<Heatmap />} />
              <Route path="/anomaly" element={<Anomaly />} />
              <Route path="/explainability" element={<Explainability />} />
            </Routes>
          </Box>
        </Box>
      </Box>
    </Router>
  );
}

export default App;