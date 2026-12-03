// material-ui
import { Button, Grid, InputLabel, Link, OutlinedInput, Stack } from "@mui/material";
// project import
import MainCard from "@/components/MainCard";
// assets
import AnimateButton from "@/components/extended/AnimateButton";
import ErrorDialog from "@/components/core/ErrorDialog";
import React, { useEffect, useState } from "react";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import DialogContent from "@mui/material/DialogContent";
import { Error as ErrorIcon } from "@mui/icons-material";
import DialogContentText from "@mui/material/DialogContentText";
import Divider from "@mui/material/Divider";
import DialogActions from "@mui/material/DialogActions";
import apiClient from "@/js/core/ApiClient";
import { RESPONSE_STATUS_OK, SERVER_ERROR_MESSAGE } from "@/js/Constant";
import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";
import { useNavigate } from "react-router";
// import { updateCurrentPageData } from "@/store/reducers/pageBuilder";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
// ==============================|| DRAWER CONTENT - NAVIGATION CARD ||============================== //

const BasicDeletePopupForm = ({ open, onClose, title, maxWidth, children, handleSubmit }) => {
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
        <Button type="submit" variant="contained" sx={{ width: "20%" }} onClick={handleSubmit}>
          {t("Delete")}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

BasicDeletePopupForm.defaultProps = {
  maxWidth: "sm"
};
export default BasicDeletePopupForm;
