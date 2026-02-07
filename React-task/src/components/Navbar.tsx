import {
  AppBar,
  Toolbar,
  Button,
  Typography,
  Box,
  Avatar,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";

const Navbar = () => {
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const user = localStorage.getItem("user");
  const username = user ? JSON.parse(user).username : "";

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <AppBar
      position="static"
      sx={{ backgroundColor: "#0a0a0aff", height: "64px" }}
    >
      <Toolbar>
        <Box
          display="flex"
          alignItems="center"
          flexGrow={1}
          sx={{ cursor: "pointer" }}
          onClick={() => navigate("/")}
        >
          <Avatar src={logo} sx={{ width: 140 }} />
        </Box>

        {!isLoggedIn ? (
          <>
            <Button color="inherit" component={Link} to="/login">
              Login
            </Button>
            <Button color="inherit" component={Link} to="/signup">
              Sign Up
            </Button>
          </>
        ) : (
          <>
            <Typography sx={{ mr: 2 }}>Hello, {username}</Typography>
            <Button color="inherit" onClick={handleLogout}>
              Logout
            </Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
