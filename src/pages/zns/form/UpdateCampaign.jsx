import { InputLabel, OutlinedInput, Stack, Select, MenuItem, FormHelperText, Button } from "@mui/material";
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
import apiClient, { fileApiClient } from "@/js/core/ApiClient";
import BasicConfirmForm from "@/components/core/BasicConfirmForm";
import BasicDropDown from "@/components/BasicDropDown";
import { Tab, Tabs, Typography } from "@mui/material";
import { Looks, Looks3Rounded, LooksOneRounded, LooksTwoRounded, Upload } from "@mui/icons-material";
import { TabPanel } from "@/components/core/TabPanel";
import { CheckCircleFilled } from "@ant-design/icons";
import { Information, Label, RowStyled } from "@/components/information/information";
import { TemplateQuality, TemplateStatus } from "../template";
import BasicDateTimePicker from "@/components/BasicTimeDatePicker";
import { convertFileUpload } from "@/js/core/FileProcesser";
import dayjs from "dayjs";

const ChooseZNSTemplate = ({ t, control, templates, register, watch }) => {
  return (
    <Stack spacing={1} sx={{ mb: 2 }}>
      <InputLabel style={{ fontWeight: "bold" }}>{t("Template")}</InputLabel>
      <Controller
        name="template"
        control={control}
        rules={{
          required: t("Template is required")
        }}
        render={({ field, fieldState }) => (
          <>
            <BasicDropDown
              items={[
                ...templates.map((item) => ({
                  label: item.templateName,
                  value: item.templateId
                }))
              ]}
              readOnly
              {...register("template")}
              value={watch("template")}
            ></BasicDropDown>
          </>
        )}
      />
    </Stack>
  );
};

const UploadFile = ({ t, control, register, watch }) => {
  return (
    <Stack spacing={1} sx={{ mb: 2 }}>
      <InputLabel style={{ fontWeight: "bold" }}>{t("List Customer File")}</InputLabel>
      <Controller
        name="file"
        control={control}
        render={({ field, fieldState }) => (
          <>
            <Button component="label" variant="contained" startIcon={!field.value && <Upload />}>
              {field.value && !!field.value[0]?.name ? field.value[0]?.name : t("Upload File")}
              <input {...register("file")} accept=".csv,.xlsx" type="file" style={{ opacity: 0, display: "none" }}></input>
            </Button>
          </>
        )}
      ></Controller>
    </Stack>
  );
};

const Confirm = ({ t, control, register, watch, template, errors }) => {
  return (
    <>
      <Stack spacing={1} sx={{ mb: 2 }}>
        <InputLabel style={{ fontWeight: "bold" }}>{t("Campaign name")}</InputLabel>
        <Controller
          name="name"
          control={control}
          render={({ field, fieldState }) => (
            <>
              <OutlinedInput
                {...field}
                id="name"
                type="text"
                placeholder={t("Campaign name")}
                onChange={(e) => {
                  field.onChange(e);
                }}
              ></OutlinedInput>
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
              <OutlinedInput
                {...field}
                id="description"
                type="text"
                placeholder={t("Description")}
                onChange={(e) => {
                  field.onChange(e);
                }}
              ></OutlinedInput>
              {errors.description && <FormHelperText error>{errors.description?.message}</FormHelperText>}
            </>
          )}
        />
      </Stack>
      <Stack spacing={1} sx={{ mb: 2 }}>
        <InputLabel style={{ fontWeight: "bold" }}>{t("Send time")}</InputLabel>
        <Controller
          name="sendTime"
          control={control}
          rules={{
            required: t("Send time is required")
          }}
          render={({ field, fieldState }) => (
            <>
              <BasicDateTimePicker
                {...field}
                id="sendTime"
                disablePast
                format="DD-MM-YYYY HH:ss"
                onChange={(e) => {
                  field.onChange(e);
                }}
              />
              {errors.sendTime && <FormHelperText error>{errors.sendTime?.message}</FormHelperText>}
            </>
          )}
        />
      </Stack>
    </>
  );
};

const UpdateCampaign = ({ open, onClose, fetchCampaignListData, templates, selectedCampaign, theme }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentTab, setCurrentTab] = useState(0);
  const [template, setTemplate] = useState(null);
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

  const { register, handleSubmit, control, formState, reset, setValue, watch, getValues } = useForm({
    reValidateMode: "onSubmit"
  });

  const errors = formState.errors;

  const onSubmit = handleSubmit(async (data) => {
    const input = new FormData();
    const file = data.file[0];
    input.append("sendTime", data.sendTime !== "" ? data.sendTime.format("YYYY-MM-DD HH:mm:ss") : "");
    input.append("znsCampaignId", data.znsCampaignId);
    input.append("name", data.name);
    input.append("description", data.description);
    input.append("templateId", data.template);
    if (file) {
      const thumbnailBlob = await convertFileUpload(file);
      input.append("file", thumbnailBlob, file.name);
    }

    setLoading(true);
    try {
      const response = await fileApiClient.post("/oas/zns-campaign/update", input);
      setLoading(false);
      if (response.code === RESPONSE_STATUS_OK) {
        setOpenSnackbar(true);
        setSnackbarMessage(t("Update campaign sucess"));
        await fetchCampaignListData();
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
  };

  useEffect(() => {
    setValue("znsCampaignId", selectedCampaign?.id);
    setValue("name", selectedCampaign?.name);
    setValue("description", selectedCampaign?.description);
    setValue("templateId", selectedCampaign?.templateId);
    setValue("template", selectedCampaign?.templateId);
    setValue("sendTime", dayjs(selectedCampaign?.sendTime));
  }, [selectedCampaign]);

  return (
    <>
      <BasicConfirmForm open={open} onClose={handleClose} title={t("Update campaign")} maxWidth="sm" handleConfirm={onSubmit}>
        <ChooseZNSTemplate t={t} templates={templates} control={control} watch={watch} register={register}></ChooseZNSTemplate>

        <UploadFile t={t} control={control} watch={watch} register={register}></UploadFile>

        <Confirm t={t} control={control} watch={watch} register={register} errors={errors}></Confirm>
      </BasicConfirmForm>

      <BasicBackdrop open={loading} />
      <ErrorDialog open={dialogOpen} onClose={handleCloseDialog} message={dialogMessage} />
      <BasicSnackbar open={openSnackbar} onClose={handleCloseSnackbar} message={snackbarMessage} />
    </>
  );
};

export default UpdateCampaign;
