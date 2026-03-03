import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box
} from "@mui/material";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

const Overview = () => {
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:8000/summary")
      .then(res => setSummary(res.data))
      .catch(err => console.error(err));
  }, []);

  if (!summary) return null;

  const chartData = [
    { name: "RSRP", value: summary.avg_RSRP },
    { name: "SINR", value: summary.avg_SINR },
    { name: "DropRate", value: summary.call_drop_rate * 100 }
  ];

  return (
    <Box sx={{ color: "white" }}>
      <Typography variant="h4" gutterBottom>
        Network Health Overview
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={4}>
          <Card sx={{ background: "#1e293b", color: "white" }}>
            <CardContent>
              <Typography variant="h6">Avg RSRP</Typography>
              <Typography variant="h4">
                {summary.avg_RSRP.toFixed(2)} dBm
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={4}>
          <Card sx={{ background: "#1e293b", color: "white" }}>
            <CardContent>
              <Typography variant="h6">Avg SINR</Typography>
              <Typography variant="h4">
                {summary.avg_SINR.toFixed(2)} dB
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={4}>
          <Card sx={{ background: "#1e293b", color: "white" }}>
            <CardContent>
              <Typography variant="h6">Call Drop Rate</Typography>
              <Typography variant="h4">
                {(summary.call_drop_rate * 100).toFixed(2)} %
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Box mt={5}>
        <Card sx={{ background: "#1e293b", p: 3 }}>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="value"
                stroke="#3b82f6"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </Box>
    </Box>
  );
};

export default Overview;