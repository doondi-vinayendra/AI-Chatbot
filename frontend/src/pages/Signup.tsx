import { useEffect } from "react";
import { useState } from "react";
import { IoIosLogIn } from "react-icons/io";
import { Box, Typography, Button } from "@mui/material";
import axios from "axios";
import CustomizedInput from "../components/shared/CustomizedInput";
import { toast } from "react-hot-toast";
import { useAuth } from "../context/useAuth";
import { useNavigate } from "react-router-dom";
import { isValidEmail } from "../utils/validation";
import { isNetworkError } from "../helpers/api-communicator";

type SignupErrors = {
  name?: string;
  email?: string;
  password?: string;
};

const Signup = () => {
  const navigate = useNavigate();
  const auth = useAuth();
  const [errors, setErrors] = useState<SignupErrors>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const nextErrors: SignupErrors = {};
    if (!name.trim()) nextErrors.name = "Name is required.";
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
      toast.loading("Signing Up", { id: "signup" });
      await auth?.signup(name.trim(), email.trim(), password);
      toast.success("Signed Up Successfully", { id: "signup" });
    } catch (error) {
      console.log(error);
      if (isNetworkError(error)) {
        toast.dismiss("signup");
        return;
      }
      if (
        axios.isAxiosError(error) &&
        error.response?.data === "User already registered"
      ) {
        setErrors({ email: "An account with this email already exists." });
        toast.dismiss("signup");
        return;
      }
      toast.error("Signing Up Failed", { id: "signup" });
    }
  };

  const clearError = (field: keyof SignupErrors) => {
    setErrors((currentErrors) => ({ ...currentErrors, [field]: undefined }));
  };

  useEffect(() => {
    if (auth?.user) {
      return navigate("/chat");
    }
  }, [auth, navigate]);

  return (
    <Box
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
      >
        <form
          onSubmit={handleSubmit}
          noValidate
          style={{
            margin: "auto",
            width: "min(100%, 400px)",
            boxSizing: "border-box",
            padding: "24px 16px",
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
              Signup
            </Typography>
            <CustomizedInput
              type="text"
              name="name"
              label="Name"
              error={Boolean(errors.name)}
              helperText={errors.name}
              onChange={() => clearError("name")}
            />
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
              Signup
            </Button>
          </Box>
        </form>
      </Box>
    </Box>
  );
};

export default Signup;
