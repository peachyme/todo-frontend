import { useState } from "react";
import { Box, Button, TextField, Typography, Paper, Link } from "@mui/material";
import { useLoginUserMutation } from "../authApi";
import { useDispatch } from "react-redux";
import { setToken } from "../authSlice";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [loginUser] = useLoginUserMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await loginUser(form).unwrap();
      if (res?.access_token) {
        dispatch(setToken(res.access_token));
        navigate("/tasks");
      } else {
        setError("Invalid credentials");
      }
    } catch {
      setError("Login failed. Try again.");
    }
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      height="100vh"
    >
      <Paper sx={{ p: 4, width: 350, backgroundColor: "#1e1e1e" }}>
        <Typography variant="h5" mb={2} color="primary">
          Welcome Back
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            variant="outlined"
            fullWidth
            label="Email"
            name="email"
            margin="normal"
            value={form.email}
            onChange={handleChange}
            sx={{
              "& .Mui-focused.MuiAutocomplete-input": {
                color: "blue",
              },
            }}
          />
          <TextField
            fullWidth
            label="Password"
            name="password"
            type="password"
            margin="normal"
            value={form.password}
            onChange={handleChange}
          />
          {error && (
            <Typography color="error" variant="body2">
              {error}
            </Typography>
          )}
          <Button type="submit" fullWidth variant="contained" sx={{ mt: 2 }}>
            Login
          </Button>
        </form>
        <Typography mt={2}>
          Don’t have an account? <Link href="/register">Register</Link>
        </Typography>
      </Paper>
    </Box>
  );
};

export default Login;
