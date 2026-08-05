import { Link } from "react-router-dom";
import Typography from "@mui/material/Typography";
const Logo = () => {
  return (
    <Link to={"/"} style={{
      display: "flex",
      marginRight: "auto",
      alignItems: "center",
      gap: "15px",
      textDecoration: "none",
    }}>
      <img
        src="gemini.svg"
        alt="ChatNova"
        width={"30px"}
        height={"30px"}
      />
      <Typography
        sx={{
          display: { md: "block", sm: "none", xs: "none" },
          mr: "auto",
          fontSize: "24px",
          fontWeight: "600",
          color: "white",
          textShadow: "2px 2px 20px #000",
        }}
      >
        MERN<span style={{ fontSize: "20px", background: "linear-gradient(135deg, #1ba1e3, #9b51e0)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}> - Gemini</span>
      </Typography>
    </Link>
  );
};

export default Logo;
