import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Logo from "./shared/Logo";
import { useAuth } from "../context/useAuth";
import NavigationLink from "./shared/NavigationLink";
import { useLocation } from "react-router-dom";
import IconButton from "@mui/material/IconButton";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import { deleteUserChats, isNetworkError } from "../helpers/api-communicator";
import toast from "react-hot-toast";
import { useState } from "react";
import ConfirmDialog from "./ConfirmDialog";

const Header = () => {
  const auth = useAuth();
  const location = useLocation();
  const isChatPage = location.pathname === "/chat";
  const [dialogOpen, setDialogOpen] = useState(false);

  const handleMobileClearChats = async () => {
    try {
      toast.loading("Deleting Chats", { id: "deletechats" });
      await deleteUserChats();
      window.dispatchEvent(new CustomEvent("clearChats"));
      toast.success("Deleted Chats Successfully", { id: "deletechats" });
    } catch (error) {
      console.log(error);
      if (isNetworkError(error)) {
        toast.dismiss("deletechats");
        return;
      }
      toast.error("Deleting chats failed", { id: "deletechats" });
    }
  };

  return (
    <>
      <AppBar
        sx={{ bgcolor: "transparent", position: "static", boxShadow: "none" }}
      >
        <Toolbar sx={{ display: "flex" }}>
          <Logo />
          <div>
            {auth?.isLoggedIn ? (
              <>
                {!isChatPage && (
                  <NavigationLink
                    bg="linear-gradient(135deg, #1ba1e3, #9b51e0)"
                    to="/chat"
                    text="Go To Chat"
                    textColor="white"
                  />
                )}
                {/* Mobile-only Delete conversation button — hidden on md+ (desktop has sidebar button) */}
                {isChatPage && (
                  <IconButton
                    onClick={() => setDialogOpen(true)}
                    sx={{
                      display: {
                        xs: "inline-flex",
                        sm: "inline-flex",
                        md: "none",
                      },
                      color: "#f43f5e",
                      border: "1px solid rgba(244, 63, 94, 0.35)",
                      bgcolor: "rgba(244, 63, 94, 0.1)",
                      borderRadius: "4px",
                      mr: 1,
                      p: "6px",
                      transition: "all 0.3s ease",
                      ":hover": {
                        bgcolor: "#f43f5e",
                        color: "white",
                        boxShadow: "0px 4px 15px rgba(244, 63, 94, 0.4)",
                      },
                    }}
                    aria-label="Delete conversation"
                    title="Delete conversation"
                  >
                    <DeleteOutlinedIcon fontSize="small" />
                  </IconButton>
                )}
                <NavigationLink
                  bg="rgba(255, 255, 255, 0.08)"
                  textColor="white"
                  to="/"
                  text="logout"
                  onClick={auth.logout}
                />
              </>
            ) : (
              <>
                <NavigationLink
                  bg="linear-gradient(135deg, #1ba1e3, #9b51e0)"
                  to="/login"
                  text="Login"
                  textColor="white"
                />
                <NavigationLink
                  bg="rgba(255, 255, 255, 0.08)"
                  textColor="white"
                  to="/signup"
                  text="Signup"
                />
              </>
            )}
          </div>
        </Toolbar>
      </AppBar>

      <ConfirmDialog
        open={dialogOpen}
        title="Delete Conversation?"
        message="All messages in this conversation will be permanently deleted. This action cannot be undone."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        onConfirm={() => {
          setDialogOpen(false);
          handleMobileClearChats();
        }}
        onCancel={() => setDialogOpen(false)}
      />
    </>
  );
};

export default Header;
