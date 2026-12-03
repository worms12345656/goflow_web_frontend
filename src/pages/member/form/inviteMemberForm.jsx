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

const InviteMemberForm = ({ open, onClose, orgId, fetchMemberListData, members }) => {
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

  // reset value in form

  const { register, handleSubmit, control, formState, reset, watch, setValue, setError } = useForm({
    reValidateMode: "onSubmit"
  });

  const errors = formState.errors;

  const onSubmit = handleSubmit(async (data) => {
    setLoading(true);
    try {
      const response = await apiClient.post("/orgs/roles/invite-by-email", {
        email: data.email,
        role: data.role,
        orgId
      });
      setLoading(false);
      if (response.code === RESPONSE_STATUS_OK) {
        setSnackbarMessage(t("Invite sent"));
        setOpenSnackbar(true);
        await fetchMemberListData();
        handleClose();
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
  });

  const handleClose = () => {
    onClose();
    setValue("email", "");
    setValue("role", "");
    reset();
  };

  return (
    <>
      <BasicConfirmForm open={open} onClose={handleClose} title={t("Invite member")} maxWidth="sm" handleConfirm={onSubmit}>
        <Stack spacing={1} sx={{ mb: 2 }}>
          <InputLabel style={{ fontWeight: "bold" }}>{t("Email")}</InputLabel>
          <Controller
            name="email"
            control={control}
            rules={{
              required: t("Email is required"),
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: t("Must be a valid email")
              }
            }}
            render={({ field, fieldState }) => (
              <>
                <OutlinedInput
                  {...field}
                  id="email"
                  type="text"
                  placeholder={t("Email")}
                  onChange={(e) => {
                    field.onChange(e);
                  }}
                  error={!!errors.email}
                />
                {errors.email && <FormHelperText error>{errors.email?.message}</FormHelperText>}
              </>
            )}
          />
        </Stack>
        <Stack spacing={1} sx={{ mb: 2 }}>
          <InputLabel style={{ fontWeight: "bold" }}>{t("Role")}</InputLabel>
          <Controller
            name="role"
            control={control}
            rules={{
              required: t("Role is required")
            }}
            render={({ field, fieldState }) => (
              <>
                <BasicDropDown
                  items={[
                    { label: t("Member"), value: "member" },
                    { label: t("Admin"), value: "admin" }
                  ]}
                  {...register("role")}
                  onChange={(e) => {
                    field.onChange(e);
                  }}
                ></BasicDropDown>
                {errors.role && <FormHelperText error>{errors.role?.message}</FormHelperText>}
              </>
            )}
          />
        </Stack>
      </BasicConfirmForm>

      <BasicBackdrop open={loading} />
      <ErrorDialog open={dialogOpen} onClose={handleCloseDialog} message={dialogMessage} />
      <BasicSnackbar theme={"success"} open={openSnackbar} onClose={handleCloseSnackbar} message={snackbarMessage} />
    </>
  );
};

export default InviteMemberForm;
