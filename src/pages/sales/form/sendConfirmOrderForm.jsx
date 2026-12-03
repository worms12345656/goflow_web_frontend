import { InputLabel, OutlinedInput, Stack, Select, MenuItem, FormHelperText, Grid, Typography, Button, TextField, Tooltip, Avatar } from "@mui/material";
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
import { Controller, useFieldArray, useForm } from "react-hook-form";
import apiClient from "@/js/core/ApiClient";
import BasicConfirmForm from "@/components/core/BasicConfirmForm";
import BasicDropDown from "@/components/BasicDropDown";
import RemoveShoppingCartIcon from '@mui/icons-material/RemoveShoppingCart';


const SendConfirmOrderForm = ({ open, onClose, orderId }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { oa } = useSelector((state) => state.oa);
  
  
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

  
  const handleSendConfirmOrderToCustomerZalo = async (orderId) => {
    const data = {
      orderId: orderId,
    };
    setLoading(true);
    try {
      const response = await apiClient.post("/orders/send-confirm-order-message", data);
      if (response.code === RESPONSE_STATUS_OK) {
        setOpenSnackbar(true);
        setSnackbarMessage(t("Order sent to customer, wait for confirmation"));
        onClose()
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

  
  return (
    <>
      <BasicConfirmForm
            title={t("Send confirm order to customer zalo")}
            open={open}
            onClose={() => {
                onClose()
            }}
            handleConfirm={() => {
                handleSendConfirmOrderToCustomerZalo(orderId);
            }}
        >
            {t("Are you sure want to send this order to customer ?")}
        </BasicConfirmForm>

      <BasicBackdrop open={loading} />
      <ErrorDialog open={dialogOpen} onClose={handleCloseDialog} message={dialogMessage} />
      <BasicSnackbar theme={"success"} open={openSnackbar} onClose={handleCloseSnackbar} message={snackbarMessage} />
    </>
  );
};

export default SendConfirmOrderForm;
