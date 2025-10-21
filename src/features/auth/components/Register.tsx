import { useState } from "react";
import { Box, Button, TextField, Typography, Paper, Link } from "@mui/material";
import { useRegisterUserMutation } from "../authApi";
import { useDispatch } from "react-redux";
import { setToken } from "../authSlice";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [registerUser] = useRegisterUserMutation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await registerUser(form).unwrap();

      // Make sure backend returns { access_token: "..." }
      if (res?.access_token) {
        dispatch(setToken(res.access_token)); // save token
        navigate("/tasks"); // go directly to tasks
      } else {
        setError("Registration succeeded but no token received.");
      }
    } catch {
      setError("Registration failed. Try again.");
    }
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" height="100vh">
      <Paper sx={{ p: 4, width: 350, backgroundColor: "#1e1e1e" }}>
        <Typography variant="h5" mb={2} color="primary">
          Create Account
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField fullWidth label="Firstname" name="firstname" margin="normal" value={form.firstname} onChange={handleChange} />
          <TextField fullWidth label="Lastname" name="lastname" margin="normal" value={form.lastname} onChange={handleChange} />
          <TextField fullWidth label="Email" name="email" margin="normal" value={form.email} onChange={handleChange} />
          <TextField fullWidth label="Password" name="password" type="password" margin="normal" value={form.password} onChange={handleChange} />
          {error && <Typography color="error" variant="body2">{error}</Typography>}
          <Button type="submit" fullWidth variant="contained" sx={{ mt: 2 }}>
            Register
          </Button>
        </form>
        <Typography mt={2}>
          Already have an account? <Link href="/login">Login</Link>
        </Typography>
      </Paper>
    </Box>
  );
};

export default Register;
