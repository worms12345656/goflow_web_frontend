import {
  InputLabel,
  OutlinedInput,
  Stack,
  Select,
  MenuItem,
  FormHelperText,
  Button,
  Box,
  Card,
  Table,
  TableRow,
  TableCell,
  TableHead,
  TableBody,
  styled,
  tableCellClasses
} from "@mui/material";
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
import { Check, FileDownload, Lightbulb, Looks, Looks3Rounded, LooksOneRounded, LooksTwoRounded, Upload } from "@mui/icons-material";
import { TabPanel } from "@/components/core/TabPanel";
import { CheckCircleFilled } from "@ant-design/icons";
import { Information, Label, RowStyled } from "@/components/information/information";
import { TemplateQuality, TemplateStatus } from "../template";
import BasicDateTimePicker from "@/components/BasicTimeDatePicker";
import { convertFileUpload } from "@/js/core/FileProcesser";
import { useTheme } from "@emotion/react";

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    border: "none"
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0
  }
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`& .${tableCellClasses.root}`]: {
    borderBottom: "none"
  },
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common,
    color: theme.palette.common,
    border: "none",
    padding: "12px 12px 12px 0",
    color: "#595959"
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
    border: "none",
    paddingLeft: 0,
    color: "#595959"
  },
  [`&.DataHeadTable`]: {
    border: "none",
    border: "1px solid #EDEDF0",
    backgroundColor: "#F4F4F6",
    padding: "12px"
  },
  [`&.DataBodyTable`]: {
    border: "none",
    border: "1px solid #EDEDF0",
    padding: "12px"
  }
}));

const ChooseZNSTemplate = ({ t, control, templates, register, watch }) => {
  return (
    <>
      <Stack spacing={1} sx={{ mb: 2 }}>
        <InputLabel style={{ fontWeight: "bold" }}>{t("Choose template you want to use on your campaign")}</InputLabel>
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
                {...register("template")}
                value={watch("template")}
                onChange={(e) => {
                  field.onChange(e);
                }}
              ></BasicDropDown>
            </>
          )}
        />
      </Stack>
    </>
  );
};

const UploadFile = ({ t, control, register, watch, onDowloadFile, theme }) => {
  return (
    <>
      <Card
        sx={{
          marginBottom: 2,
          padding: 2,
          marginTop: 2,
          boxShadow: "inherit",
          border: "1px solid",
          borderColor: "#e6ebf1",
          bgcolor: "#EAECFC"
        }}
      >
        <Stack direction={"row"} sx={{ alignItems: "flex-start", gap: 2 }}>
          <Lightbulb sx={{ color: theme.palette.primary.main }}></Lightbulb>
          <Stack>
            <Stack direction={"row"} sx={{ alignItems: "center", gap: 1 }}>
              {t("Make sure campaign receiver file match with format")}
            </Stack>
            <Stack direction={"row"} sx={{ alignItems: "center", gap: 1 }}>
              <Check sx={{ color: theme.palette.primary.main }}></Check>
              {t("Upload file format: XLSX, CSV, XLS")}
            </Stack>
            <Stack direction={"row"} sx={{ alignItems: "center", gap: 1 }}>
              <Check sx={{ color: theme.palette.primary.main }}></Check>
              {t("Upload file can contain up to 100,000 lines")}
            </Stack>
            <Stack direction={"row"} sx={{ alignItems: "center", gap: 1 }}>
              <Check sx={{ color: theme.palette.primary.main }}></Check>
              {t("Columns's name in file must match with params's name")}
            </Stack>
            <Stack direction={"row"} sx={{ alignItems: "center", gap: 1 }}>
              <Check sx={{ color: theme.palette.primary.main }}></Check>
              {t("List doesn't contain duplicate data")}
            </Stack>
          </Stack>
        </Stack>
      </Card>
      <Stack direction={"row"} sx={{ justifyContent: "space-between" }}>
        <InputLabel style={{ fontWeight: "bold" }}>
          {t("Template File Information")}
          <br />
          <Typography component={"span"}>
            {t("Data in upload file need to match column's order and requirement of params as below")}
          </Typography>
        </InputLabel>
        <Button variant="contained" startIcon={<FileDownload />} sx={{ width: "fit-content" }} onClick={onDowloadFile}>
          {t("Download CSV template file")}
        </Button>
      </Stack>
      <Table sx={{ border: "none", mb: 1, mt: 1 }} aria-label="customized table">
        <TableHead>
          <StyledTableRow>
            <StyledTableCell>
              <Typography style={{ fontWeight: "bold" }}>{t("Column's order")}</Typography>
            </StyledTableCell>
            <StyledTableCell>{t("Column")} 1</StyledTableCell>
            <StyledTableCell>{t("Column")} 2</StyledTableCell>
            <StyledTableCell>{t("Column")} 3</StyledTableCell>
          </StyledTableRow>
        </TableHead>
        <TableBody>
          <StyledTableRow>
            <StyledTableCell>
              <Typography style={{ fontWeight: "bold" }}>{t("Params")}</Typography>
            </StyledTableCell>
            <StyledTableCell className="DataHeadTable">phone</StyledTableCell>
            <StyledTableCell className="DataHeadTable">guest_name</StyledTableCell>
            <StyledTableCell className="DataHeadTable">public_path</StyledTableCell>
          </StyledTableRow>
          <StyledTableRow>
            <StyledTableCell>
              <Typography style={{ fontWeight: "bold" }}>{t("Sample data")}</Typography>
            </StyledTableCell>
            <StyledTableCell className="DataBodyTable">8496987xxxx</StyledTableCell>
            <StyledTableCell className="DataBodyTable">gueat_name_sample</StyledTableCell>
            <StyledTableCell className="DataBodyTable">public_path_sample</StyledTableCell>
          </StyledTableRow>
          <StyledTableRow>
            <StyledTableCell>
              <Typography style={{ fontWeight: "bold" }}>{t("Params's requirement")}</Typography>
            </StyledTableCell>
            <StyledTableCell>{t("phone")}(15)</StyledTableCell>
            <StyledTableCell>{t("Customer Name")}(30)</StyledTableCell>
            <StyledTableCell>{t("URL")}(200)</StyledTableCell>
          </StyledTableRow>
        </TableBody>
      </Table>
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
    </>
  );
};

const Confirm = ({ t, control, register, watch, template, errors }) => {
  return (
    <>
      <Stack spacing={1} sx={{ mb: 2 }}>
        <InputLabel style={{ fontWeight: "bold" }}>{t("Template Id")}</InputLabel>
        <Controller
          name="templateId"
          control={control}
          render={({ field, fieldState }) => (
            <>
              <OutlinedInput
                {...field}
                id="templateId"
                type="text"
                placeholder={t("Template Id")}
                onChange={(e) => {
                  field.onChange(e);
                }}
                readOnly
              />
            </>
          )}
        />
      </Stack>
      <Stack spacing={1} sx={{ mb: 2 }}>
        <InputLabel style={{ fontWeight: "bold" }}>{t("Template name")}</InputLabel>
        <Controller
          name="name"
          control={control}
          render={({ field, fieldState }) => (
            <>
              <OutlinedInput
                {...field}
                id="name"
                type="text"
                placeholder={t("Template name")}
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
                format="DD-MM-YYYY HH:mm"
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

const CreateCampaign = ({ open, onClose, oaId, templates, fetchCampaignListData, theme }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentTab, setCurrentTab] = useState(0);
  const [template, setTemplate] = useState(null);
  // const { campaigns } = useSelector((state) => state.campaigns);
  // const { templates } = useSelector((state) => state.templates);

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

  // const onDowloadFile = () => {
  //   const filePath = "/import_customer.csv";
  //   const a = document.createElement("a");
  //   a.href = filePath;
  //   a.download = "import_customer.csv";
  //   document.body.appendChild(a);
  //   a.click();
  // };
  const onDowloadFile = async () => {
    const response = await apiClient.get(`/oas/zns-campaign/download-sample-file?oaId=${oaId}&templateId=${getValues("template")}`);
    if (response) {
      const blob = new Blob([response], { type: "text/csv" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "sample.csv";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    }
  };

  // reset value in form

  const { register, handleSubmit, control, formState, reset, setValue, watch, getValues } = useForm({
    reValidateMode: "onSubmit"
  });

  const handleChangeTab = (event, newValue) => {
    switch (newValue) {
      case 0: {
        setCurrentTab(0);
        break;
      }
      case 1: {
        watch("template") && setCurrentTab(1);
        break;
      }
      case 2: {
        watch("template") && watch("file") && setCurrentTab(2);
        break;
      }
    }
  };

  const errors = formState.errors;

  const onStep1Submit = handleSubmit(async (data) => {
    setCurrentTab(1);
  });

  const onStep2Submit = handleSubmit(async (data) => {
    watch("file") && setCurrentTab(2);
  });

  const onStep3Submit = handleSubmit(async (data) => {
    const input = new FormData();
    const file = data.file[0];
    input.append("sendTime", data.sendTime !== "" ? data.sendTime.format("YYYY-MM-DD HH:mm:ss") : "");
    input.append("oaId", oaId);
    input.append("name", data.name);
    input.append("description", data.description);
    input.append("templateId", data.templateId);
    if (file) {
      const thumbnailBlob = await convertFileUpload(file);
      input.append("file", thumbnailBlob, file.name);
    }

    setLoading(true);
    try {
      const response = await fileApiClient.post("/oas/zns-campaign/create", input);
      setLoading(false);
      if (response.code === RESPONSE_STATUS_OK) {
        setOpenSnackbar(true);
        setSnackbarMessage(t("Create campaign success"));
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
    setValue("template", "");
    setValue("file", "");
    setCurrentTab(0);
  };

  useEffect(() => {
    const fetchTemplateData = async () => {
      if (!getValues("template")) return;
      const response = await apiClient.get(`/oas/templates/get?oaId=${oaId}&templateId=${getValues("template")}`);
      if (response.code === RESPONSE_STATUS_OK) {
        const template = response.data.oaTemplate;
        setTemplate(template);
        setValue("name", `${template?.templateName} ${template?.templateId}`);
        setValue("templateId", template?.templateId);
      } else {
        // navigate("/500");
      }
    };
    fetchTemplateData();
  }, [currentTab]);

  return (
    <>
      <BasicConfirmForm
        open={open}
        onClose={handleClose}
        title={t("Create campaign")}
        maxWidth="md"
        handleConfirm={currentTab === 0 ? onStep1Submit : currentTab === 1 ? onStep2Submit : onStep3Submit}
        labelButton={currentTab !== 2 ? "Next" : "Confirm"}
      >
        <Box sx={{ width: "100%", height: "560px" }}>
          <Tabs value={currentTab} variant="fullWidth" onChange={handleChangeTab} aria-label="basic tabs example" sx={{ paddingBottom: 2 }}>
            <Tab label={t("Choose ZNS Template")} icon={<LooksOneRounded />} iconPosition="start" />
            <Tab label={t("Setting List")} disabled={!watch("template")} icon={<LooksTwoRounded />} iconPosition="start" />
            <Tab
              label={t("Confirm")}
              disabled={!(watch("template") && watch("file") && watch("file")[0])}
              icon={<Looks3Rounded />}
              iconPosition="start"
            />
          </Tabs>
          <TabPanel value={currentTab} index={0} sx={{ paddingleft: 0 }}>
            <ChooseZNSTemplate t={t} templates={templates} control={control} watch={watch} register={register}></ChooseZNSTemplate>
          </TabPanel>
          <TabPanel value={currentTab} index={1}>
            <UploadFile t={t} control={control} watch={watch} register={register} onDowloadFile={onDowloadFile} theme={theme}></UploadFile>
          </TabPanel>
          <TabPanel value={currentTab} index={2}>
            <Confirm t={t} control={control} watch={watch} register={register} errors={errors}></Confirm>
          </TabPanel>
        </Box>
      </BasicConfirmForm>

      <BasicBackdrop open={loading} />
      <ErrorDialog open={dialogOpen} onClose={handleCloseDialog} message={dialogMessage} />
      <BasicSnackbar open={openSnackbar} onClose={handleCloseSnackbar} message={snackbarMessage} />
    </>
  );
};

export default CreateCampaign;
