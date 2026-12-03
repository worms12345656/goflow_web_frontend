import ChipInput from "@/components/BasicChipInput";
import BasicBackdrop from "@/components/core/BasicBackdrop";
import BasicConfirmForm from "@/components/core/BasicConfirmForm";
import BasicSnackbar from "@/components/core/BasicSnackbar";
import ErrorDialog from "@/components/core/ErrorDialog";
import { RESPONSE_STATUS_OK, SERVER_ERROR_MESSAGE } from "@/js/Constant";
import apiClient from "@/js/core/ApiClient";
import { FormHelperText, InputLabel, OutlinedInput, Stack } from "@mui/material";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";

const AddCustomer = ({ open, onClose, oaId, fetchCustomerListData }) => {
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

  const { register, handleSubmit, control, formState, reset, watch } = useForm({
    defaultValues: {
      name: "",
      phone: "",
      pid: "",
      description: "",
      province: "",
      district: "",
      address: "",
      fb: "",
      ig: "",
      tiktok: "",
      shopee: "",
      tags: ""
    },
    reValidateMode: "onSubmit"
  });

  const errors = formState.errors;

  const onSubmit = handleSubmit(async (data) => {
    setLoading(true);
    const customer = {
      name: data.name,
      phone: data.phone,
      pid: data.pid,
      description: data.description,
      province: data.province,
      district: data.district,
      address: data.address,
      fb: data.fb,
      ig: data.ig,
      tiktok: data.tiktok,
      shopee: data.shopee,
      tags: data.tags
    };
    try {
      const response = await apiClient.post("/customers/create", {
        oaId,
        ...customer
      });
      setLoading(false);
      if (response.code === RESPONSE_STATUS_OK) {
        setOpenSnackbar(true);
        setSnackbarMessage(t("Add customer success"));
        const newCustomer = response.data.customer;
        await fetchCustomerListData();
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
    reset();
  };

  return (
    <>
      <BasicConfirmForm open={open} onClose={handleClose} title={t("Add new customer")} maxWidth="sm" handleConfirm={onSubmit}>
        <Stack spacing={1} sx={{ mb: 2 }}>
          <InputLabel style={{ fontWeight: "bold" }}>{t("Name*")}</InputLabel>
          <Controller
            name="name"
            control={control}
            rules={{
              required: t("Name is required")
            }}
            render={({ field, fieldState }) => (
              <>
                <OutlinedInput
                  {...field}
                  id="name"
                  type="text"
                  placeholder={t("Name")}
                  onChange={(e) => {
                    field.onChange(e);
                  }}
                  error={!!errors.name}
                />
                {errors.name && <FormHelperText error>{errors.name?.message}</FormHelperText>}
              </>
            )}
          />
        </Stack>
        <Stack spacing={1} sx={{ mb: 2 }}>
          <InputLabel style={{ fontWeight: "bold" }}>{t("Phone*")}</InputLabel>
          <Controller
            name="phone"
            control={control}
            rules={{
              required: t("Phone is required"),
              pattern: {
                value: /^(\+84|0)(3|5|7|8|9)([0-9]{8})$/,
                message: t("Must be a valid phone number")
              }
            }}
            render={({ field, fieldState }) => (
              <>
                <OutlinedInput
                  {...field}
                  id="phone"
                  type="text"
                  placeholder={t("phone")}
                  onChange={(e) => {
                    field.onChange(e);
                  }}
                  error={!!errors.phone}
                />
                {errors.phone && <FormHelperText error>{errors.phone?.message}</FormHelperText>}
              </>
            )}
          />
        </Stack>
        {/* <Stack spacing={1} sx={{ mb: 2 }}>
          <InputLabel style={{ fontWeight: "bold" }}>{t("Person id")}</InputLabel>
          <Controller
            name="pid"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <OutlinedInput
                  {...field}
                  id="pid"
                  type="text"
                  placeholder={t("pid")}
                  onChange={(e) => {
                    field.onChange(e);
                  }}
                  readOnly
                  error={!!errors.pid}
                />
                {errors.pid && <FormHelperText error>{errors.pid?.message}</FormHelperText>}
              </>
            )}
          />
        </Stack> */}
        <Stack spacing={1} sx={{ mb: 2 }}>
          <InputLabel style={{ fontWeight: "bold" }}>{t("Description*")}</InputLabel>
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
                  placeholder={t("Description")}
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
          <InputLabel style={{ fontWeight: "bold" }}>{t("Province")}</InputLabel>
          <Controller
            name="province"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <OutlinedInput
                  {...field}
                  id="province"
                  type="text"
                  placeholder={t("Province")}
                  onChange={(e) => {
                    field.onChange(e);
                  }}
                  error={!!errors.province}
                />
                {errors.province && <FormHelperText error>{errors.province?.message}</FormHelperText>}
              </>
            )}
          />
        </Stack>
        <Stack spacing={1} sx={{ mb: 2 }}>
          <InputLabel style={{ fontWeight: "bold" }}>{t("District")}</InputLabel>
          <Controller
            name="district"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <OutlinedInput
                  {...field}
                  id="district"
                  type="text"
                  placeholder={t("District")}
                  onChange={(e) => {
                    field.onChange(e);
                  }}
                  error={!!errors.district}
                />
                {errors.district && <FormHelperText error>{errors.district?.message}</FormHelperText>}
              </>
            )}
          />
        </Stack>
        <Stack spacing={1} sx={{ mb: 2 }}>
          <InputLabel style={{ fontWeight: "bold" }}>{t("Address")}</InputLabel>
          <Controller
            name="address"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <OutlinedInput
                  {...field}
                  id="address"
                  type="text"
                  placeholder={t("Address")}
                  onChange={(e) => {
                    field.onChange(e);
                  }}
                  error={!!errors.address}
                />
                {errors.address && <FormHelperText error>{errors.address?.message}</FormHelperText>}
              </>
            )}
          />
        </Stack>
        {/* <Stack spacing={1} sx={{ mb: 2 }}>
          <InputLabel style={{ fontWeight: "bold" }}>{t("Fb")}</InputLabel>
          <Controller
            name="fb"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <OutlinedInput
                  {...field}
                  id="fb"
                  type="text"
                  placeholder={t("Fb")}
                  onChange={(e) => {
                    field.onChange(e);
                  }}
                  error={!!errors.fb}
                />
                {errors.fb && <FormHelperText error>{errors.fb?.message}</FormHelperText>}
              </>
            )}
          />
        </Stack>
        <Stack spacing={1} sx={{ mb: 2 }}>
          <InputLabel style={{ fontWeight: "bold" }}>{t("Ig")}</InputLabel>
          <Controller
            name="ig"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <OutlinedInput
                  {...field}
                  id="ig"
                  type="text"
                  placeholder={t("Ig")}
                  onChange={(e) => {
                    field.onChange(e);
                  }}
                  error={!!errors.ig}
                />
              </>
            )}
          />
        </Stack>

        <Stack spacing={1} sx={{ mb: 2 }}>
          <InputLabel style={{ fontWeight: "bold" }}>{t("Tiktok")}</InputLabel>
          <Controller
            name="tiktok"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <OutlinedInput
                  {...field}
                  id="tiktok"
                  type="text"
                  placeholder={t("Tiktok")}
                  onChange={(e) => {
                    field.onChange(e);
                  }}
                />
              </>
            )}
          />
        </Stack> */}

        <Stack spacing={1} sx={{ mb: 2 }}>
          <InputLabel style={{ fontWeight: "bold" }}>{t("Tag")}</InputLabel>
          <Controller
            name="tags"
            control={control}
            render={({ field, fieldState }) => (
              // <>
              //   <OutlinedInput
              //     {...field}
              //     id="tag"
              //     type="text"
              //     placeholder={t("Tag")}
              //     onChange={(e) => {
              //       field.onChange(e);
              //     }}
              //   />
              // </>
              <ChipInput
                chips={field.value}
                field={field}
                id="tag"
                placeholder={t("Tag")}
                helperText={t("Press Enter or ',' to add a tag")}
              ></ChipInput>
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

export default AddCustomer;
