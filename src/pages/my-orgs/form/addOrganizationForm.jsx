import { InputLabel, OutlinedInput, Stack, Select, MenuItem, InputAdornment, IconButton, FormHelperText } from "@mui/material";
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

const AddOrganizationForm = ({ open, onClose, getOrgs }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, control, formState, reset } = useForm();
  const errors = formState.errors;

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

  const resetFormValue = () => {
    setEmail("");
  };

  const handleClose = () => {
    onClose();
    reset();
  };

  const onSubmit = handleSubmit(async (data) => {
    setLoading(true);
    const input = {
      name: data.name,
      description: data.description,
      category: data.category
    };
    try {
      const response = await apiClient.post("/orgs/create", input);
      if (response.code === RESPONSE_STATUS_OK) {
        setOpenSnackbar(true);
        setSnackbarMessage(t("Success create organizations"));
        await getOrgs();
        handleClose();
      } else {
        setDialogOpen(true);
        setDialogMessage(t(response.message));
      }
    } catch (e) {
      setDialogOpen(true);
      setDialogMessage(t(SERVER_ERROR_MESSAGE));
    }
    setLoading(false);
  });

  return (
    <>
      <BasicPopupForm open={open} onClose={handleClose} title={t("Create Organization")} maxWidth="sm" handleSubmit={onSubmit}>
        <Stack spacing={1} sx={{ mb: 2 }}>
          <InputLabel style={{ fontWeight: "bold" }}>{t("Organization Name*")}</InputLabel>
          <Controller
            name="name"
            control={control}
            rules={{
              required: t("Name is required"),
              maxLength: { value: 255, message: t("Name is too long") }
            }}
            render={({ field, fieldState }) => (
              <>
                <OutlinedInput
                  {...field}
                  id="name"
                  type="text"
                  placeholder={t("Organization Name")}
                  onChange={(e) => {
                    field.onChange(e);
                  }}
                  error={!!fieldState.error}
                />
                {fieldState.error && <FormHelperText error>{fieldState.error.message}</FormHelperText>}
              </>
            )}
          />
        </Stack>
        <Stack spacing={1} sx={{ mb: 2 }}>
          <InputLabel style={{ fontWeight: "bold" }}>{t("Organization Description*")}</InputLabel>
          <Controller
            name="description"
            control={control}
            rules={{
              required: t("Description is required")
            }}
            render={({ field, fieldState }) => (
              <>
                <OutlinedInput
                  {...field}
                  id="description"
                  type="text"
                  placeholder={t("Organization Description")}
                  onChange={(e) => {
                    field.onChange(e);
                  }}
                  error={!!errors.description}
                />
                {errors.description && <FormHelperText error>{errors.description?.message}</FormHelperText>}
              </>
            )}
          />
        </Stack>
        <Stack spacing={1} sx={{ mb: 2 }}>
          <InputLabel style={{ fontWeight: "bold" }}>{`${t("Organization Category")}*`}</InputLabel>
          <Controller
            name="category"
            control={control}
            rules={{
              required: t("Category is required"),
              maxLength: { value: 255, message: t("Category too long") }
            }}
            render={({ field, fieldState }) => (
              <>
                <OutlinedInput
                  {...field}
                  id="category"
                  type="text"
                  placeholder={t("Organization Category")}
                  onChange={(e) => {
                    field.onChange(e);
                  }}
                  error={!!errors.category}
                />
                {errors.category && <FormHelperText error>{errors.category?.message}</FormHelperText>}
              </>
            )}
          />
        </Stack>
        {/* <Stack spacing={1} sx={{mb: 2}}>
				<InputLabel htmlFor="phone" style={{fontWeight: 'bold'}}>{t("Phone")}</InputLabel>
				<OutlinedInput
					fullWidth
					id="phone"
					name="phone"
					value={phone}
					onChange={(e) => setPhone(e.target.value)}
				/>
			</Stack>
			<Stack spacing={1} sx={{mb: 2}}>
                <InputLabel htmlFor="rsvp" style={{fontWeight: 'bold', marginBottom: '8px'}}>{t("RSVP status")}</InputLabel>
                <Select
                    id="guest-rsvp-status"
                    value={rsvp}
                    onChange={(e) => setRsvp(e.target.value)}
                    style={{
                        width: '100%'
                    }}
                >
                    {guestRsvpStatus.map((item, index) => {
                        return <MenuItem
                            key={index}
                            value={item.value}
                        >
                            {t(item.value)}
                        </MenuItem>;
                    })}
                </Select>
			</Stack> */}
      </BasicPopupForm>

      <BasicBackdrop open={loading} />
      <ErrorDialog open={dialogOpen} onClose={handleCloseDialog} message={dialogMessage} />
      <BasicSnackbar open={openSnackbar} onClose={handleCloseSnackbar} message={snackbarMessage} />
    </>
  );
};

export default AddOrganizationForm;
