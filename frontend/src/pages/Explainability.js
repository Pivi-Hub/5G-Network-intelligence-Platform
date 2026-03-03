import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";
import { Typography } from "@mui/material";

const Explainability = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8000/explain")
      .then(res => {
        const formatted = Object.entries(res.data).map(([key, value]) => ({
          feature: key,
          importance: value
        }));
        setData(formatted);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <Typography variant="h4" sx={{ color: "white", mb: 2 }}>
        AI Model Explainability
      </Typography>

      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={data}>
          <XAxis dataKey="feature" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip />
          <Bar dataKey="importance" fill="#3b82f6" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Explainability;