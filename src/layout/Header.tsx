// src/components/Header.tsx
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  CircularProgress,
} from "@mui/material";
import { useGetMeQuery } from "../features/auth/userApi";
import { useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";

export const Header = () => {
  const { data: user, isLoading } = useGetMeQuery();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <AppBar position="sticky" color="primary" sx={{ mb: 4 }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        {isLoading ? (
          <CircularProgress size={24} color="inherit" />
        ) : (
          <Typography variant="h6" noWrap>
            {user?.firstname || ""} {user?.lastname || ""}
          </Typography>
        )}

        <Button
          color="inherit"
          variant="outlined"
          onClick={handleLogout}
          sx={{
            textTransform: "none",
            borderColor: "#FFBDBD",
            color: "#FFBDBD",
          }}
        >
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
};
