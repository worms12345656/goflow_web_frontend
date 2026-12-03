import { InputLabel, OutlinedInput, Stack, Select, MenuItem, FormHelperText } from "@mui/material";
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

const AddTagOaCustomer = ({ open, onClose, customerOA, oa, fetchOACustomerListData }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const { guestList } = useSelector((state) => (state.event && state.event.eventModuleData ? state.event.eventModuleData : []));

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

  const { register, setValue, handleSubmit, control, formState, reset } = useForm({
    reValidateMode: "onSubmit"
  });

  const errors = formState.errors;

  const onSubmit = handleSubmit(async (data) => {
    // setLoading(true);

    const input = {
      zaloOAUserId: customerOA.zaloOAUserId,
      oaId: oa.id,
      tag: data.tag
    };
    try {
      const response = await apiClient.post("/oas/customers/tags", input);
      setLoading(false);
      if (response.code === RESPONSE_STATUS_OK) {
        setOpenSnackbar(true);
        setSnackbarMessage(t("Add tags customer success"));
        await fetchOACustomerListData();
        handleClose();
      } else {
        setDialogOpen(true);
        setDialogMessage(t(response.message));
      }
    } catch (e) {
      setDialogOpen(true);
      setDialogMessage(t(SERVER_ERROR_MESSAGE));
    } finally {
      setLoading(false);
    }
  });

  const handleClose = () => {
    onClose();
    reset();
  };

  // useEffect(() => {
  //   const fetchCustomerData = async () => {
  //     setValue("tag", customerOA?.tags.join(","));
  //   };
  //   fetchCustomerData();
  // }, [customerOA]);

  return (
    <>
      <BasicConfirmForm open={open} onClose={handleClose} title={t("Add Tag Customer")} maxWidth="sm" handleConfirm={onSubmit}>
        <Stack spacing={1} sx={{ mb: 2 }}>
          <InputLabel style={{ fontWeight: "bold" }}>{t("Tag")}</InputLabel>
          <Controller
            name="tag"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <OutlinedInput
                  {...field}
                  id="tag"
                  type="text"
                  placeholder={t("Tag")}
                  onChange={(e) => {
                    field.onChange(e);
                  }}
                />
              </>
            )}
          />
        </Stack>
      </BasicConfirmForm>

      <BasicBackdrop open={loading} />
      <ErrorDialog open={dialogOpen} onClose={handleCloseDialog} message={dialogMessage} />
      <BasicSnackbar open={openSnackbar} onClose={handleCloseSnackbar} message={snackbarMessage} />
    </>
  );
};

export default AddTagOaCustomer;
