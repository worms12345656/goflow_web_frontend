// material-ui
import { Button, Grid, InputLabel, Link, MenuItem, OutlinedInput, Select, Stack, Typography } from "@mui/material";
// project import
import MainCard from "@/components/MainCard";
// assets
import AnimateButton from "@/components/extended/AnimateButton";
import ErrorDialog from "@/components/core/ErrorDialog";
import React, { useEffect, useRef, useState } from "react";
import { fileApiClient } from "@/js/core/ApiClient";
import { RESPONSE_STATUS_OK, SERVER_ERROR_MESSAGE, SUBSCRIPTION_ERROR_CODE } from "@/js/Constant";
import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";
import { useLocation, useNavigate } from "react-router";
import { updateCurrentPageData } from "@/store/reducers/pageBuilder";
import { useDispatch, useSelector } from "react-redux";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@material-ui/icons/Close";
import { convertFileUpload } from "@/js/core/FileProcesser";
import { useTranslation } from "react-i18next";
import apiClient from "@/js/core/ApiClient";
import Box from "@mui/material/Box";
import { useTheme } from "@mui/material/styles";
import defaultThumbnail from "@/assets/images/preview_template.png";
import { setSubscriptionErrorCreatePage } from "@/store/reducers/temporary";
import BasicPopupForm from "@/components/core/BasicPopupForm";
import BasicBackdrop from "@/components/core/BasicBackdrop";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import Divider from "@mui/material/Divider";
import DialogActions from "@mui/material/DialogActions";

const SelectTemplateForm = ({ open, onClose, discountCode }) => {
  const { t } = useTranslation();
  const theme = useTheme();

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { systemTemplates } = useSelector((state) => state.pageBuilder);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [selectedTemplate, setSelectedTemplate] = useState(systemTemplates[0]);

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setDialogMessage("");
  };

  // reset value in form
  useEffect(() => {
    if (!open) {
      resetFormValue();
    }
  }, [open]);

  const resetFormValue = () => {
    setSelectedTemplate(null);
  };

  const handleUpgradePlusZalo = async () => {
    try {
      const data = {
        usagePlanType: "plus",
        usagePlanInfo: {
          templateName: selectedTemplate.name,
          templateId: selectedTemplate.id
        },
        discountCode: discountCode
      };
      let response = await apiClient.post("/zalo/zalopay", data);
      if (response.code === RESPONSE_STATUS_OK) {
        window.open(response.data.zalopay.order_url);
      } else {
        setDialogOpen(true);
        setDialogMessage(t(SERVER_ERROR_MESSAGE));
      }
    } catch (e) {
      setDialogOpen(true);
      setDialogMessage(t(SERVER_ERROR_MESSAGE));
    }
  };

  const handleUpgradePlusLemon = async () => {
    try {
      const checkoutData = {
        usagePlan: "plus"
      };
      let response = await apiClient.post(`payment/lemon/checkout`, checkoutData);
      if (response.code === RESPONSE_STATUS_OK) {
        window.open(response.data.payment.checkoutUrl);
      }
    } catch (e) {
      console.log("Error here - need to redirect");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    await handleUpgradePlusZalo();
    setLoading(false);
  };

  const handleSelectTemplate = (template) => {
    setSelectedTemplate(template);
  };

  return (
    <>
      <Dialog open={open} onClose={onClose} fullWidth={true} maxWidth={"sm"} sx={"sx"} scroll="body">
        <DialogTitle
          sx={{
            backgroundColor: "var(--form-popup-title-bg-color)",
            fontWeight: "bold",
            color: "var(--form-popup-title-color)",
            display: "flex",
            justifyContent: "space-between",
            fontSize: "24px"
          }}
        >
          {t("Select template for plus subscription")}
          <IconButton aria-label="close" onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <Divider></Divider>

        <DialogContent>
          <Box
            sx={{
              pt: 3,
              height: "100%",
              display: "flex",
              justifyContent: "center"
            }}
          >
            <Box sx={{ width: "80%" }}>
              {discountCode && (
                <Stack spacing={1} sx={{ mb: 2 }}>
                  <>
                    <InputLabel htmlFor="discount" style={{ fontWeight: "bold" }}>
                      {" "}
                      {t(`Discount code`)}
                    </InputLabel>
                    <OutlinedInput id="discount" value={discountCode} name="discount" readOnly={true} disabled={true} />
                  </>
                </Stack>
              )}

              <Stack spacing={1} sx={{ mb: 0 }}>
                <InputLabel htmlFor="name" style={{ fontWeight: "bold", marginBottom: "15px" }}>
                  {t("Choose 1 premium template and have unlimited access to wedding planning features")}*
                </InputLabel>
                <Stack flexWrap="wrap" container direction="row" sx={{ justifyContent: "flex-start", mt: 1, width: "100%" }}>
                  {systemTemplates.map((template, index) => {
                    if (template.category !== "wedding") {
                      return null;
                    }
                    if (template.type === "free") {
                      return null;
                    }
                    const thumbnailUrl = template.data.thumbnailLandingPage
                      ? template.data.thumbnailLandingPage.url
                      : template.thumbnail && template.thumbnail.url
                        ? template.thumbnail.url
                        : defaultThumbnail;

                    return (
                      <Box
                        item
                        key={index}
                        xs={6}
                        sx={{
                          alignItems: "center",
                          width: "30%",
                          cursor: "pointer",
                          marginRight: "15px",
                          marginBottom: "18px"
                        }}
                        onClick={() => handleSelectTemplate(template)}
                      >
                        <Box
                          sx={{
                            borderRadius: "8px",
                            width: "100%",
                            boxShadow: selectedTemplate && template.id === selectedTemplate.id ? "none" : "0 2px 4px rgba(0, 0, 0, 0.3)",
                            border:
                              selectedTemplate && template.id === selectedTemplate.id ? `2px solid ${theme.palette.primary.main}` : "none",
                            height: "100px",
                            overflow: "hidden"
                          }}
                        >
                          <img
                            src={thumbnailUrl}
                            alt="Full Screen"
                            width="100%"
                            height={100}
                            style={{
                              borderRadius: "8px",
                              overflow: "clip",
                              objectFit: "cover"
                            }}
                          />
                        </Box>
                        <Typography
                          variant="h6"
                          sx={{
                            fontWeight: "bold",
                            textAlign: "center",
                            marginTop: "4px",
                            color: selectedTemplate && template.id === selectedTemplate.id ? `${theme.palette.primary.main}` : "#000"
                          }}
                        >
                          {t(template.name)}
                        </Typography>
                      </Box>
                    );
                  })}
                </Stack>
              </Stack>
            </Box>
          </Box>
        </DialogContent>

        <Divider></Divider>

        <DialogActions
          sx={{
            justifyContent: "flex-end",
            p: "15px 24px"
          }}
        >
          <Button
            onClick={onClose}
            variant="contained"
            sx={{
              width: "20%",
              backgroundColor: "var(--form-popup-cancel-button-bg-color)",
              color: "var(--form-popup-cancel-button-color)",
              "&:hover": {
                backgroundColor: "var(--form-popup-cancel-button-bg-color)"
              }
            }}
          >
            {t("Cancel")}
          </Button>
          <Button type="submit" variant="contained" sx={{ width: "20%" }} onClick={handleSubmit}>
            {t("Checkout now")}
          </Button>
        </DialogActions>
      </Dialog>

      <BasicBackdrop open={loading} />
      <ErrorDialog open={dialogOpen} onClose={handleCloseDialog} message={dialogMessage} />
    </>
  );
};

export default SelectTemplateForm;
