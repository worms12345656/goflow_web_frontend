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

const BasicConfirmForm = ({ open, onClose, title, maxWidth, children, handleConfirm, labelButton = "Confirm" }) => {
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
            width: "20%",
            backgroundColor: "var(--form-popup-cancel-button-bg-color)",
            color: "var(--form-popup-cancel-button-color)",
            "&:hover": {
              backgroundColor: "var(--form-popup-cancel-button-bg-color)"
            }
          }}
        >
          {t("Cancel")}
        </Button>
        <Button type="submit" variant="contained" sx={{ width: "20%" }} onClick={handleConfirm}>
          {t(labelButton)}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

BasicConfirmForm.defaultProps = {
  maxWidth: "sm"
};
export default BasicConfirmForm;
