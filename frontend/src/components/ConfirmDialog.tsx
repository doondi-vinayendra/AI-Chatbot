import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  IconButton,
  Box,
} from "@mui/material";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

type ConfirmDialogProps = {
  open: boolean;
  title?: string;
  message?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
};

const ConfirmDialog = ({
  open,
  title = "Are you sure?",
  message = "This action cannot be undone.",
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
}: ConfirmDialogProps) => {
  return (
    <Dialog
      open={open}
      // onClose={onCancel}
      PaperProps={{
        sx: {
          background: "rgba(15, 23, 42, 0.92)",
          backdropFilter: "blur(20px)",
          borderRadius: "4px",
          boxShadow: "0 25px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(244, 63, 94, 0.08)",
          minWidth: { xs: "300px", sm: "380px" },
          p: 1,
          overflow: "visible",
        },
      }}
      slotProps={{
        backdrop: {
          sx: {
            backdropFilter: "blur(4px)",
            backgroundColor: "rgba(0, 0, 0, 0.6)",
          },
        },
      }}
    >
      {/* Close button */}
      <IconButton
        onClick={onCancel}
        size="small"
        sx={{
          position: "absolute",
          top: 12,
          right: 12,
          color: "rgba(148, 163, 184, 0.7)",
          ":hover": { color: "white", bgcolor: "rgba(255,255,255,0.08)" },
        }}
      >
        <CloseRoundedIcon fontSize="small" />
      </IconButton>

      <DialogTitle
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          pt: 2.5,
          pb: 1,
          pr: 5,
          fontFamily: '"Google Sans Flex", "Google Sans", sans-serif',
          fontWeight: 700,
          fontSize: "18px",
          color: "white",
        }}
      >
        {/* Warning icon badge */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 38,
            height: 38,
            borderRadius: "4px",
            bgcolor: "rgba(244, 63, 94, 0.15)",
            border: "1px solid rgba(244, 63, 94, 0.3)",
            flexShrink: 0,
          }}
        >
          <WarningAmberRoundedIcon sx={{ color: "#f43f5e", fontSize: "20px"}} />
        </Box>
        {title}
      </DialogTitle>

      <DialogContent sx={{ pb: 1 }}>
        <DialogContentText
          sx={{
            color: "#94a3b8",
            fontFamily: '"Google Sans Flex", "Google Sans", sans-serif',
            fontSize: "14px",
            lineHeight: 1.6,
          }}
        >
          {message}
        </DialogContentText>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
        <Button
          onClick={onCancel}
          variant="outlined"
          sx={{
            flex: 1,
            borderColor: "rgba(255,255,255,0.12)",
            color: "#94a3b8",
            borderRadius: "4px",
            fontFamily: '"Google Sans Flex", "Google Sans", sans-serif',
            fontWeight: 600,
            textTransform: "none",
            ":hover": {
              borderColor: "rgba(255,255,255,0.25)",
              bgcolor: "rgba(255,255,255,0.05)",
              color: "white",
            },
          }}
        >
          {cancelLabel}
        </Button>
        <Button
          onClick={onConfirm}
          variant="contained"
          sx={{
            flex: 1,
            bgcolor: "#f43f5e",
            color: "white",
            borderRadius: "4px",
            fontFamily: '"Google Sans Flex", "Google Sans", sans-serif',
            fontWeight: 700,
            textTransform: "none",
            boxShadow: "0 4px 15px rgba(244, 63, 94, 0.35)",
            ":hover": {
              bgcolor: "#e11d48",
              boxShadow: "0 6px 20px rgba(244, 63, 94, 0.5)",
            },
          }}
        >
          {confirmLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ConfirmDialog;
