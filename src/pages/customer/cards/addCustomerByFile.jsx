import {
  InputLabel,
  OutlinedInput,
  Stack,
  Select,
  MenuItem,
  FormHelperText,
  Dialog,
  DialogTitle,
  IconButton,
  Divider,
  DialogContent,
  Typography,
  Button,
  Box
} from "@mui/material";
import React, { useEffect, useState, useRef } from "react";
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
import CloseIcon from "@mui/icons-material/Close";
import { Add, FileDownload, Upload } from "@mui/icons-material";
import { convertFileUpload } from "@/js/core/FileProcesser";

const UploadCustomerList = ({ open, onClose, oaId, fetchCustomerListData }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [customer, setCustomer] = useState();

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

  const { register, setValue, handleSubmit, getValues, control, formState, reset, watch } = useForm({
    reValidateMode: "onSubmit"
  });

  const errors = formState.errors;

  const onDowloadFile = () => {
    const filePath = "../../import.xlsx";
    const a = document.createElement("a");
    a.href = filePath;
    a.download = "import.xlsx";
    document.body.appendChild(a);
    a.click();
  };

  const onSubmit = handleSubmit(async (data) => {
    console.log("file", data.file[0]);
    const file = data.file[0];
    setLoading(true);
    const eventData = new FormData();
    eventData.append("oaId", oaId);
    if (file) {
      const thumbnailBlob = await convertFileUpload(file);
      eventData.append("file", thumbnailBlob, file.name);
    }
    try {
      const response = await fileApiClient.post("/customers/import", eventData);
      setLoading(false);
      if (response.code === RESPONSE_STATUS_OK) {
        setOpenSnackbar(true);
        setSnackbarMessage(t("Upload customer success"));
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
    setValue("file", "");
  };

  return (
    <>
      <BasicConfirmForm open={open} onClose={handleClose} title={t("Upload Customer List")} maxWidth="sm" handleConfirm={onSubmit}>
        <>
          <Typography>
            {t(
              "Before uploading your list, make sure you have enough identifiers in the correct format. The list needs to be in a CSV or XLSX format. Required for the name column, optional for other columns."
            )}
          </Typography>
          <Stack direction={"row"} sx={{ alignItems: "center", gap: 1, pt: 2, pb: 2 }}>
            {/* <BasicDropDown label="Sắp xếp theo" sx={{ width: 300 }} onChange={() => {}} value={""} items={[{ item: "", value: "" }]} /> */}
            <Button variant="contained" startIcon={<FileDownload />} onClick={onDowloadFile}>
              {t("Download CSV template file")}
            </Button>
          </Stack>
          <Typography sx={{ pb: 2 }}>{t("Drop or click to upload your file")}</Typography>
          {/* <OutlinedInput onClick={handleUploadFile} value={file} readOnly></OutlinedInput> */}
          <Controller
            name="file"
            control={control}
            render={({ field, fieldState }) => (
              <>
                <Button component="label" variant="contained" startIcon={!field.value && <Upload />}>
                  {field.value ? field.value[0]?.name : t("Upload File")}
                  <input {...register("file")} accept=".csv,.xlsx" type="file" style={{ opacity: 0, display: "none" }}></input>
                </Button>
              </>
            )}
          ></Controller>
        </>
      </BasicConfirmForm>

      <BasicBackdrop open={loading} />
      <ErrorDialog open={dialogOpen} onClose={handleCloseDialog} message={dialogMessage} />
      <BasicSnackbar open={openSnackbar} onClose={handleCloseSnackbar} message={snackbarMessage} />
    </>
  );
};

export default UploadCustomerList;
