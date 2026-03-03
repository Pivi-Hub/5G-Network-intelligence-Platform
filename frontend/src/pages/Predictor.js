import React, { useState } from "react";
import axios from "axios";
import {
  Box,
  TextField,
  Button,
  Typography,
  Card,
  CardContent,
  Grid
} from "@mui/material";

const Predictor = () => {
  const [form, setForm] = useState({
    RSRP: -100,
    SINR: 10,
    RSRQ: -10,
    throughput_dl: 50,
    latency: 50,
    speed: 30
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const predict = () => {
    axios.get("http://localhost:8000/predict", { params: form })
      .then(res => setResult(res.data.call_drop_prediction))
      .catch(err => console.error(err));
  };

  return (
    <Box sx={{ color: "white" }}>
      <Typography variant="h4" gutterBottom>
        AI Call Drop Risk Predictor
      </Typography>

      <Card sx={{ background: "#1e293b", p: 3 }}>
        <Grid container spacing={2}>
          {Object.keys(form).map((key) => (
            <Grid item xs={4} key={key}>
              <TextField
                fullWidth
                label={key}
                name={key}
                value={form[key]}
                onChange={handleChange}
                variant="outlined"
                InputProps={{ style: { color: "white" } }}
                sx={{
                  "& .MuiInputLabel-root": { color: "#94a3b8" }
                }}
              />
            </Grid>
          ))}
        </Grid>

        <Box mt={3}>
          <Button variant="contained" onClick={predict}>
            Predict Risk
          </Button>
        </Box>

        {result !== null && (
          <Box mt={3}>
            <Typography variant="h5">
              Risk Level: {result === 1 ? "HIGH" : "LOW"}
            </Typography>
          </Box>
        )}
      </Card>
    </Box>
  );
};

export default Predictor;