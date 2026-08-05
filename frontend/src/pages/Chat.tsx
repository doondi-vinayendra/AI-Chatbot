import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Box, Avatar, Typography, Button, IconButton } from "@mui/material";
import { useAuth } from "../context/useAuth";
import ChatItem from "../components/chat/ChatItem";
import { IoMdSend } from "react-icons/io";
// import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  deleteUserChats,
  getUserChats,
  isNetworkError,
  sendChatRequest,
} from "../helpers/api-communicator";
import toast from "react-hot-toast";
import ConfirmDialog from "../components/ConfirmDialog";
type Message = {
  role: "user" | "assistant";
  content: string;
};
const Chat = () => {
  // const navigate = useNavigate();
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const latestMessageRef = useRef<HTMLDivElement | null>(null);
  const chatRequestControllerRef = useRef<AbortController | null>(null);
  const isMountedRef = useRef(false);
  const auth = useAuth();
  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  // Tracks whether we just loaded history — so we can jump instantly to bottom
  // instead of visibly smooth-scrolling down the entire chat on navigation.
  const isInitialLoad = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;

    return () => {
      isMountedRef.current = false;
      chatRequestControllerRef.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (latestMessageRef.current) {
      latestMessageRef.current.scrollIntoView({
        behavior: isInitialLoad.current ? "instant" : "smooth",
        block: "start",
      });
      // After the first scroll, all future scrolls should be smooth
      isInitialLoad.current = false;
    }
  }, [chatMessages]);

  useEffect(() => {
    const textarea = inputRef.current;
    if (!textarea) return;

    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 180)}px`;
  }, [input]);

  // Listen for mobile header's clear-chats event
  useEffect(() => {
    const onClearChats = () => setChatMessages([]);
    window.addEventListener("clearChats", onClearChats);
    return () => window.removeEventListener("clearChats", onClearChats);
  }, []);

  const handleSubmit = async () => {
    const content = input;
    if (!content || content.trim() === "") return;
    if (isLoading) return;
    setInput("");
    const newMessage: Message = { role: "user", content };
    setChatMessages((prev) => [...prev, newMessage]);
    setIsLoading(true);
    const controller = new AbortController();
    chatRequestControllerRef.current = controller;
    try {
      const chatData = await sendChatRequest(content, controller.signal);
      if (isMountedRef.current) {
        setChatMessages([...chatData.chats]);
      }
    } catch (err) {
      if (axios.isCancel(err)) return;
      if (isNetworkError(err)) return;
      console.error(err);
      if (isMountedRef.current) {
        toast.error("Failed to get a response");
        // Remove the optimistic user message on failure
        setChatMessages((prev) => prev.slice(0, -1));
      }
    } finally {
      if (chatRequestControllerRef.current === controller) {
        chatRequestControllerRef.current = null;
      }
      if (isMountedRef.current) {
        setIsLoading(false);
      }
    }
    //
  };

  const handleDeleteChats = async () => {
    try {
      toast.loading("Deleting Chats", { id: "deletechats" });
      await deleteUserChats();
      setChatMessages([]);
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

  useLayoutEffect(() => {
    if (auth?.isLoggedIn && auth.user) {
      const controller = new AbortController();
      toast.loading("Loading Chats", { id: "loadchats" });
      getUserChats(controller.signal)
        .then((data) => {
          if (isMountedRef.current) {
            setChatMessages([...data.chats]);
            toast.success("Successfully loaded chats", { id: "loadchats" });
          }
        })
        .catch((err) => {
          if (axios.isCancel(err)) return;
          if (isNetworkError(err)) {
            toast.dismiss("loadchats");
            return;
          }
          console.log(err);
          if (isMountedRef.current) {
            toast.error("Loading Failed", { id: "loadchats" });
          }
        });

      return () => controller.abort();
    }
  }, [auth]);

  return (
    <Box
      sx={{
        display: "flex",
        flex: 1,
        width: "100%",
        height: "90vh",
        gap: 3,
        minWidth: 0,
        minHeight: 0,
      }}
    >
      {/* Side Container */}
      <Box
        sx={{
          display: { md: "flex", xs: "none", sm: "none" },
          flex: 0.2,
          flexDirection: "column",
          px: 2,
        }}
      >
        <Box
          sx={{
            display: "flex",
            width: "100%",
            height: "55vh",
            bgcolor: "rgba(15, 23, 42, 0.7)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: "8px",
            flexDirection: "column",
            p: 2,
            boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.25)",
          }}
        >
          <Avatar
            sx={{
              mx: "auto",
              my: 2,
              background: "linear-gradient(135deg, #1ba1e3, #9b51e0)",
              color: "white",
              fontWeight: 700,
              width: 54,
              height: 54,
              fontSize: "20px",
              boxShadow: "0px 4px 15px rgba(155, 81, 224, 0.4)",
            }}
          >
            {auth?.user?.name[0]}
            {auth?.user?.name.split(" ")[1]?.[0]}
          </Avatar>
          <Typography
            sx={{
              mx: "auto",
              fontFamily: '"Google Sans Flex", "Google Sans", sans-serif',
              color: "#94a3b8",
              fontWeight: 600,
            }}
          >
            You are talking to{" "}
            <span style={{ color: "#8ab4f8" }}>Gemini AI</span>
          </Typography>
          <Typography
            sx={{
              mx: "auto",
              fontFamily: '"Google Sans Flex", "Google Sans", sans-serif',
              my: 3,
              p: 1,
              textAlign: "center",
              color: "#64748b",
              fontSize: "13px",
            }}
          >
            Ask anything related to Knowledge, Coding, Business, or Advice.
            Avoid sharing sensitive personal information.
          </Typography>
          <Button
            onClick={() => setDeleteDialogOpen(true)}
            sx={{
              width: "200px",
              my: "auto",
              color: "#f43f5e",
              fontWeight: "700",
              borderRadius: "8px",
              mx: "auto",
              border: "1px solid rgba(244, 63, 94, 0.3)",
              bgcolor: "rgba(244, 63, 94, 0.1)",
              transition: "all 0.3s ease",
              ":hover": {
                bgcolor: "#f43f5e",
                color: "white",
                boxShadow: "0px 4px 15px rgba(244, 63, 94, 0.4)",
              },
            }}
          >
            Delete Conversation
          </Button>
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          flex: { md: 0.8, xs: 1, sm: 1 },
          flexDirection: "column",
          px: 2,
          minWidth: 0,
          minHeight: 0,
        }}
      >
        <Box
          sx={{
            width: "100%",
            minWidth: 0,
            flex: 1,
            minHeight: 0,
            borderColor: "#000000",
            borderRadius: "8px",
            mx: "auto",
            display: "flex",
            flexDirection: "column",
            overflow: "scroll",
            overflowX: "hidden",
            overflowY: "auto",
            scrollBehavior: "smooth",
          }}
        >
          {chatMessages.map((chat, index) => {
            const isLast = index === chatMessages.length - 1;
            return (
              <div key={index} ref={isLast ? latestMessageRef : null}>
                <ChatItem content={chat.content} role={chat.role} />
              </div>
            );
          })}
          {isLoading && (
            <div ref={latestMessageRef}>
              <ChatItem content="" role="assistant" isLoading={true} />
            </div>
          )}
        </Box>

        <div
          style={{
            width: "100%",
            borderRadius: "8px",
            backgroundColor: "rgba(15, 23, 42, 0.8)",
            // border: "1px solid rgba(155, 81, 224, 0.35)",
            display: "flex",
            margin: 0,
            marginTop: "12px",
            flexShrink: 0,
            boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.3)",
          }}
        >
          <textarea
            ref={inputRef}
            aria-label="Type your message"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSubmit();
              }
            }}
            style={{
              width: "100%",
              minHeight: "64px",
              maxHeight: "180px",
              backgroundColor: "transparent",
              padding: "20px 24px",
              border: "none",
              outline: "none",
              color: isLoading ? "rgba(255,255,255,0.4)" : "white",
              fontSize: "18px",
              fontFamily: "inherit",
              lineHeight: 1.5,
              resize: "none",
              overflowY: "auto",
              boxSizing: "border-box",
              cursor: isLoading ? "not-allowed" : "text",
              transition: "color 0.2s ease",
            }}
          />
          <IconButton
            onClick={handleSubmit}
            disabled={isLoading || input.trim() === ""}
            sx={{
              color: isLoading ? "rgba(155, 81, 224, 0.3)" : "#9b51e0",
              mx: 1,
              transition: "all 0.2s ease",
              ":hover": isLoading
                ? {}
                : { color: "#1ba1e3", transform: "scale(1.1)" },
            }}
          >
            <IoMdSend style={{ fontSize: "24px" }} />
          </IconButton>
        </div>
      </Box>

      <ConfirmDialog
        open={deleteDialogOpen}
        title="Delete Conversation?"
        message="All messages in this conversation will be permanently deleted. This action cannot be undone."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        onConfirm={() => {
          setDeleteDialogOpen(false);
          handleDeleteChats();
        }}
        onCancel={() => setDeleteDialogOpen(false)}
      />
    </Box>
  );
};

export default Chat;
