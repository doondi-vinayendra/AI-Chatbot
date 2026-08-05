import { Box, useMediaQuery, useTheme } from "@mui/material";
import TypingAnim from "../components/typer/TypingAnim";

const Home = () => {
  const theme = useTheme();
  const isBelowMd = useMediaQuery(theme.breakpoints.down("md"));
  return (
    <Box
      sx={{
        // width: "100%",
        height: "calc(100vh - 90px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: { xs: "center", md: "space-between" },
        gap: { xs: 2, md: 0 },
        overflow: "hidden",
        px: 2,
        pb: 2,
      }}
    >
      <Box sx={{ mt: { xs: 0, md: 1 }, textAlign: "center" }}>
        <TypingAnim />
      </Box>

      <Box
        sx={{
          width: "100%",
          display: "flex",
          flexDirection: { md: "row", xs: "column", sm: "column" },
          gap: { xs: 1, md: 4 },
          my: { xs: 1, md: 2 },
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <img
          className="pulse-float"
          src="gemini.svg"
          alt="Gemini spark"
          style={{ width: isBelowMd ? "44px" : "130px", margin: "auto" }}
        />
        <img
          className="rotate"
          src="gemini.svg"
          alt="Gemini spark"
          style={{
            width: "130px",
            margin: "auto",
            display: isBelowMd ? "none" : "block",
          }}
        />
      </Box>

      <Box
        sx={{
          display: "flex",
          mx: "auto",
          flex: { xs: "unset", md: 1 },
          minHeight: 0,
          mb: { xs: 0, md: 1 },
        }}
      >
        <img
          src="chat.png"
          alt="chatbot"
          style={{
            display: "flex",
            margin: "auto",
            maxHeight: isBelowMd ? "52vh" : "100%",
            width: isBelowMd ? "90%" : "60%",
            borderRadius: "8px",
            boxShadow:
              "0px 10px 80px rgba(155, 81, 224, 0.35), 0px 0px 40px rgba(27, 161, 227, 0.25)",
            border: "1px solid rgba(155, 81, 224, 0.3)",
            padding: 8,
            objectFit: "contain",
          }}
        />
      </Box>
    </Box>
  );
};

export default Home;
