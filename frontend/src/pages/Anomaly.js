import React, { useEffect, useState } from "react";
import axios from "axios";
import { Typography, Card, CardContent } from "@mui/material";

const Anomaly = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:8000/anomaly")
      .then(res => setData(res.data))
      .catch(err => console.error(err));
  }, []);

  if (!data) return null;

  return (
    <div>
      <Typography variant="h4" sx={{ color: "white", mb: 2 }}>
        Network Anomaly Detection
      </Typography>

      <Card sx={{ background: "#1e293b", color: "white" }}>
        <CardContent>
          <Typography variant="h5">
            Total Samples: {data.total_samples}
          </Typography>

          <Typography variant="h5" sx={{ mt: 2 }}>
            Anomalies Detected: {data.anomalies_detected}
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
};

export default Anomaly;