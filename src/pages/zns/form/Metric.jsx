import { InputLabel, OutlinedInput, Stack, Select, MenuItem, FormHelperText, Button, Grid } from "@mui/material";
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
import NumberCard from "@/components/core/statistic/NumberCard";

const Metric = ({ open, onClose, selectedCampaign }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState(null);

  const handleClose = () => {
    onClose();
  };

  useEffect(() => {
    const fetchTemplateData = async () => {
      const response = await apiClient.get(`/oas/zns-campaign/get-metrics?znsCampaignId=${selectedCampaign.id}`);
      if (response.code === RESPONSE_STATUS_OK) {
        setData(response.data.oaZnsCampaign);
      }
    };
    selectedCampaign && fetchTemplateData();
  }, [selectedCampaign]);
  
  
  return (
    <>
      <BasicConfirmForm open={open} onClose={handleClose} title={t("Metric campaign")} maxWidth="sm" handleConfirm={handleClose}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={12} md={6} lg={6}>
            <NumberCard title={t("Total")} count={data?.total || 0} />
          </Grid>
          <Grid item xs={12} sm={12} md={6} lg={6}>
            <NumberCard title={t("Total sent")} count={data?.totalSent || 0} />
          </Grid>
          <Grid item xs={12} sm={12} md={6} lg={6}>
            <NumberCard title={t("Total invalid")} count={data?.totalInvalid || 0} />
          </Grid>
          <Grid item xs={12} sm={12} md={6} lg={6}>
            <NumberCard title={t("Total received")} count={data?.totalReceived || 0} />
          </Grid>
          <Grid item xs={12} sm={12} md={6} lg={6}>
            <NumberCard title={t("Total sent success")} count={data?.totalSentFail || 0} />
          </Grid>
        
          <Grid item xs={12} sm={12} md={6} lg={6}>
            <NumberCard title={t("Total sent fail")} count={data?.totalSentSuccess || 0} />
          </Grid>
          
        </Grid>
      </BasicConfirmForm>
    </>
  );
};

export default Metric;
