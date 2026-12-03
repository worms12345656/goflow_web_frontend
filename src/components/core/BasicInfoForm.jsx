// material-ui
import { Button } from "@mui/material";
import React, { useEffect, useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import DialogContent from "@mui/material/DialogContent";
import Divider from "@mui/material/Divider";
import DialogActions from "@mui/material/DialogActions";
import { useTranslation } from "react-i18next";
import { useTheme } from "@mui/material/styles";

const BasicInfoForm = ({ open, onClose, title, maxWidth, children }) => {
  const { t } = useTranslation();
  const theme = useTheme();

  return (
    <Dialog id="basic-info-form" open={open} onClose={onClose} fullWidth={true} maxWidth={maxWidth} width="300px">
      <DialogTitle
        sx={{
          backgroundColor: theme.palette.primary.main,
          fontWeight: "bold",
          color: "#fff",
          display: "flex",
          justifyContent: "space-between",
          fontSize: "21px",
          height: "60px",
          padding: "15px"
        }}
      >
        {title ? title : "Popup form"}
        <IconButton aria-label="close" sx={{ color: "#fff" }} onClick={onClose}>
          <CloseIcon color="#fff" sx={{ background: "#fff", color: "#fff" }} />
        </IconButton>
      </DialogTitle>

      <Divider></Divider>

      <DialogContent>{children}</DialogContent>

      <Divider></Divider>
    </Dialog>
  );
};

BasicInfoForm.defaultProps = {
  maxWidth: "sm"
};
export default BasicInfoForm;
