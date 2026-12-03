import {
  InputLabel,
  OutlinedInput,
  Stack,
  Select,
  MenuItem,
  FormHelperText,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
  Divider,
  Chip
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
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
import { Label, RowStyled } from "@/components/information/information";
import { Information } from "@/components/information/information";
import ChipInput from "@/components/BasicChipInput";

const CustomerDetail = ({ open, onClose, customer }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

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

  useEffect(() => {
    const fetchCustomerData = async () => {
      setValue("tags", customer?.tags);
    };
    fetchCustomerData();
  }, [customer]);

  return (
    <>
      <BasicConfirmForm open={open} onClose={onClose} title={t("Customer Detail")} maxWidth="sm" handleConfirm={onClose}>
        <Stack spacing={1} sx={{ mb: 2 }}>
          <InputLabel style={{ fontWeight: "bold" }}>{t("Name")}</InputLabel>
          <Controller
            name="name"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <OutlinedInput {...field} id="name" type="text" readOnly placeholder={customer?.name || t("Name")} />
              </>
            )}
          />
        </Stack>
        <Stack spacing={1} sx={{ mb: 2 }}>
          <InputLabel style={{ fontWeight: "bold" }}>{t("Phone")}</InputLabel>
          <Controller
            name="phone"
            control={control}
            rules={{
              required: t("Phone is required")
            }}
            render={({ field, fieldState }) => (
              <>
                <OutlinedInput {...field} id="phone" readOnly type="text" placeholder={customer?.phone || t("Phone")} />
              </>
            )}
          />
        </Stack>
        <Stack spacing={1} sx={{ mb: 2 }}>
          <InputLabel style={{ fontWeight: "bold" }}>{t("Person id")}</InputLabel>
          <Controller
            name="pid"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <OutlinedInput {...field} readOnly id="pid" type="text" placeholder={customer?.pid || t("Person id")} />
              </>
            )}
          />
        </Stack>
        <Stack spacing={1} sx={{ mb: 2 }}>
          <InputLabel style={{ fontWeight: "bold" }}>{t("Description")}</InputLabel>
          <Controller
            name="description"
            control={control}
            rules={{
              required: t("Description is required")
            }}
            render={({ field, fieldState }) => (
              <>
                <OutlinedInput {...field} readOnly id="description" type="text" placeholder={customer?.description || t("Description")} />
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
                  readOnly
                  type="text"
                  placeholder={customer?.province || t("Province")}
                  onChange={(e) => {
                    field.onChange(e);
                  }}
                />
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
                <OutlinedInput {...field} readOnly id="district" type="text" placeholder={customer?.district || t("District")} />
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
                <OutlinedInput {...field} readOnly id="address" type="text" placeholder={customer?.address || t("Address")} />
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
                <OutlinedInput {...field} id="fb" type="text" placeholder={customer?.fb?.url || t("Fb")} />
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
                <OutlinedInput {...field} id="ig" type="text" placeholder={customer?.ig?.url || t("Ig")} />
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
                <OutlinedInput {...field} id="tiktok" type="text" placeholder={customer?.tiktok?.url || t("Tiktok")} />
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
              <>
                <ChipInput
                  readOnly
                  chips={field.value}
                  field={field}
                  id="tag"
                  placeholder={t("Tag")}
                  helperText={t("Press Enter or ',' to add a tag")}
                ></ChipInput>
              </>
            )}
          />
        </Stack>
      </BasicConfirmForm>
    </>
  );
};

export default CustomerDetail;
