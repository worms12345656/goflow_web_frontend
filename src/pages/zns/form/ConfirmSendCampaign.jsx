import { InputLabel, OutlinedInput, Stack, Select, MenuItem, FormHelperText, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import ErrorDialog from "@/components/core/ErrorDialog";
import { RESPONSE_STATUS_ERROR, RESPONSE_STATUS_OK, SERVER_ERROR_MESSAGE } from "@/js/Constant";
import BasicPopupForm from "@/components/core/BasicPopupForm";
import BasicBackdrop from "@/components/core/BasicBackdrop";
import BasicSnackbar from "@/components/core/BasicSnackbar";
import { Controller, useForm } from "react-hook-form";
import apiClient from "@/js/core/ApiClient";
import BasicConfirmForm from "@/components/core/BasicConfirmForm";
import BasicDropDown from "@/components/BasicDropDown";

const ConfirmSendCampaign = ({ open, onClose, campaign, fetchCampaignListData }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const handleCloseSnackbar = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpenSnackbar(false);
  };
  const handleCloseDialog = () => {
    setDialogOpen(false);
    setDialogMessage("");
  };

  const onSubmit = async () => {
    setLoading(true);
    try {
      console.log("SSLS", campaign);
      const response = await apiClient.post("/oas/zns-campaign/confirm-send", {
        znsCampaignId: campaign.id
      });
      setLoading(false);
      if (response.code === RESPONSE_STATUS_OK) {
        setSnackbarMessage(t("Campaign is sending now"));
        setOpenSnackbar(true);
        await fetchCampaignListData();
        onClose();
      } else {
        setDialogOpen(true);
        setDialogMessage(response.message);
      }
    } catch (e) {
      setDialogOpen(true);
      setDialogMessage(t(SERVER_ERROR_MESSAGE));
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    onClose();
    reset();
  };

  return (
    <>
      <BasicConfirmForm
        open={open}
        onClose={handleClose}
        title={t("Confirm send")}
        maxWidth="sm"
        handleConfirm={() => {
          onSubmit();
        }}
      >
        <Typography>{t("Are you confirm to send this campaign now?")}</Typography>
      </BasicConfirmForm>
      <BasicBackdrop open={loading} />
      <ErrorDialog open={dialogOpen} onClose={handleCloseDialog} message={dialogMessage} />
      <BasicSnackbar theme={"success"} open={openSnackbar} onClose={handleCloseSnackbar} message={snackbarMessage} />
    </>
  );
};

export default ConfirmSendCampaign;
