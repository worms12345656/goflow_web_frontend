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

const InviteRole = ({ open, onClose, orgId, userId, fetchMemberListData }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const params = useParams();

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

  const { register, handleSubmit, control, formState, reset } = useForm({
    reValidateMode: "onSubmit"
  });

  const errors = formState.errors;

  const onSubmit = handleSubmit(async (data) => {
    setLoading(true);
    try {
      const response = await apiClient.post("/orgs/roles/update", {
        userId,
        role: data.role,
        orgId
      });
      setLoading(false);
      if (response.code === RESPONSE_STATUS_OK) {
        setOpenSnackbar(true);
        setSnackbarMessage(t("Update success"));
        await fetchMemberListData();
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
  });

  const handleClose = () => {
    onClose();
    reset();
  };

  return (
    <>
      <BasicConfirmForm open={open} onClose={handleClose} title={t("Update Role")} maxWidth="sm" handleConfirm={onSubmit}>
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
      <BasicSnackbar open={openSnackbar} onClose={handleCloseSnackbar} message={snackbarMessage} />
    </>
  );
};

export default InviteRole;
