import { useEffect, useState } from "react";
import { IoIosLogIn } from "react-icons/io";
import { Box, Typography, Button } from "@mui/material";
import axios from "axios";
import CustomizedInput from "../components/shared/CustomizedInput";
import { toast } from "react-hot-toast";
import { useAuth } from "../context/useAuth";
import { useNavigate } from "react-router-dom";
import { isValidEmail } from "../utils/validation";
import { isNetworkError } from "../helpers/api-communicator";

type LoginErrors = {
  email?: string;
  password?: string;
};

const Login = () => {
  const navigate = useNavigate();
  const auth = useAuth();
  const [errors, setErrors] = useState<LoginErrors>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const nextErrors: LoginErrors = {};
    if (!email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!isValidEmail(email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (password.length < 6) {
      nextErrors.password = "Password must be at least 6 characters.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    try {
      toast.loading("Signing In", { id: "login" });
      await auth?.login(email.trim(), password);
      toast.success("Signed In Successfully", { id: "login" });
    } catch (error) {
      console.log(error);
      if (isNetworkError(error)) {
        toast.dismiss("login");
        return;
      }
      if (axios.isAxiosError(error)) {
        if (error.response?.data === "User not registered") {
          setErrors({ email: "No account exists with this email." });
          toast.dismiss("login");
          return;
        }
        if (error.response?.data === "Incorrect Password") {
          setErrors({ password: "Incorrect password." });
          toast.dismiss("login");
          return;
        }
      }
      toast.error("Signing In Failed", { id: "login" });
    }
  };

  const clearError = (field: keyof LoginErrors) => {
    setErrors((currentErrors) => ({ ...currentErrors, [field]: undefined }));
  };

  useEffect(() => {
    if (auth?.user) {
      return navigate("/chat");
    }
  }, [auth, navigate]);

  return (
    <Box
      // width={"100%"}
      height={"calc(100vh - 90px)"}
      display="flex"
      flex={1}
      alignItems="center"
      justifyContent="center"
      px={{ xs: 2, md: 4 }}
    >
      <Box
        padding={4}
        display={{ md: "flex", sm: "none", xs: "none" }}
        justifyContent="center"
        alignItems="center"
      >
        <img src="airobot.png" alt="Robot" style={{ width: "380px" }} />
      </Box>
      <Box
        display={"flex"}
        flex={{ xs: 1, md: 0.5 }}
        justifyContent={"center"}
        alignItems={"center"}
        padding={2}
      >
        <form
          onSubmit={handleSubmit}
          noValidate
          style={{
            margin: "auto",
            width: "min(100%, 400px)",
            boxSizing: "border-box",
            padding: "32px 16px",
            background: "rgba(15, 23, 42, 0.75)",
            boxShadow: "0px 10px 40px rgba(0, 0, 0, 0.5)",
            borderRadius: "8px",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <Typography
              variant="h4"
              textAlign="center"
              padding={2}
              fontWeight={600}
              color="white"
            >
              Login
            </Typography>
            <CustomizedInput
              type="email"
              name="email"
              label="Email"
              error={Boolean(errors.email)}
              helperText={errors.email}
              onChange={() => clearError("email")}
            />
            <CustomizedInput
              type="password"
              name="password"
              label="Password"
              error={Boolean(errors.password)}
              helperText={errors.password}
              onChange={() => clearError("password")}
            />
            <Button
              type="submit"
              sx={{
                px: 2,
                py: 1.5,
                mt: 3,
                width: "100%",
                borderRadius: "8px",
                background: "linear-gradient(135deg, #1ba1e3, #9b51e0)",
                color: "white",
                fontWeight: 600,
                transition: "all 0.3s ease",
                ":hover": {
                  background: "linear-gradient(135deg, #9b51e0, #e25492)",
                  boxShadow: "0px 4px 20px rgba(155, 81, 224, 0.4)",
                },
              }}
              endIcon={<IoIosLogIn />}
            >
              Login
            </Button>
          </Box>
        </form>
      </Box>
    </Box>
  );
};

export default Login;
