import { Dialog, DialogTitle, Box } from "@mui/material";
import { useState } from "react";

export default function BasicDialog(props) {
  const { onClose, open } = props;

  const handleClose = () => {
    onClose();
  };

  return (
    <Dialog onClose={handleClose} open={open} sx={{ borderRadius: "10px" }}>
      {props.title && <DialogTitle sx={{ fontWeight: 700, textAlign: "center", fontSize: "30px" }}>{props.title}</DialogTitle>}
      <Box sx={{ borderRadius: "8px" }}>{props.children}</Box>
    </Dialog>
  );
}
