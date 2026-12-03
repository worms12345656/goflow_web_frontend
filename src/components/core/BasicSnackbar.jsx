import DialogActions from "@mui/material/DialogActions";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import React from "react";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Divider from "@mui/material/Divider";
import { Error as ErrorIcon } from "@mui/icons-material";
import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";
import MoreOptions from "./MoreOptions";

const BasicSnackbar = ({
  open,
  onClose,
  message,
  position = {
    vertical: "bottom",
    horizontal: "right"
  },
  theme = "success"
}) => {
  return (
    <Snackbar
      open={open}
      autoHideDuration={3000}
      onClose={onClose}
      anchorOrigin={{
        vertical: position.vertical,
        horizontal: position.horizontal
      }}
    >
      <Alert severity={theme} variant="filled" sx={{ color: "white" }}>
        {message}
      </Alert>
    </Snackbar>
  );
};

export default BasicSnackbar;
