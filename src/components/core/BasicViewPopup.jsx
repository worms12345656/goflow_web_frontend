// material-ui
import { Button, Grid, InputLabel, Link, OutlinedInput, Stack } from "@mui/material";
import React, { useEffect, useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import DialogContent from "@mui/material/DialogContent";
import Divider from "@mui/material/Divider";
import DialogActions from "@mui/material/DialogActions";
import { useTranslation } from "react-i18next";

const BasicViewPopup = ({ open, onClose, title, maxWidth, children }) => {
  const { t } = useTranslation();

  return (
    <Dialog open={open} onClose={onClose} fullWidth={true} maxWidth={maxWidth}>
      <DialogTitle
        sx={{
          backgroundColor: "var(--form-popup-title-bg-color)",
          fontWeight: "bold",
          color: "var(--form-popup-title-color)",
          display: "flex",
          justifyContent: "space-between",
          fontSize: "24px"
        }}
      >
        {title ? title : "Popup form"}
        <IconButton aria-label="close" onClick={onClose}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <Divider></Divider>

      <DialogContent>{children}</DialogContent>

      <Divider></Divider>

      <DialogActions
        sx={{
          justifyContent: "flex-end",
          p: "15px 24px"
        }}
      >
        <Button
          onClick={onClose}
          variant="contained"
          sx={{
            width: "20%"
          }}
        >
          {t("Done")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

BasicViewPopup.defaultProps = {
  maxWidth: "sm"
};
export default BasicViewPopup;
