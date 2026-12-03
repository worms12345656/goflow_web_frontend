import {
  Button,
  Dialog,
  DialogContent,
  Grid,
  Stack,
  Typography,
  Box,
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";
import React, { useState } from "react";
import AnimateButton from "@/components/extended/AnimateButton";
import ErrorDialog from "@/components/core/ErrorDialog";
import BasicBackdrop from "@/components/core/BasicBackdrop";
import { useTheme } from "@mui/material/styles";
import { useTranslation } from "react-i18next";
import authRightSide from "@/assets/images/auth/authRightSide.jpeg";
import DoneIcon from "@mui/icons-material/Done";

const UpgradeUsagePlanForm = ({ open, onClose }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setDialogMessage("");
  };

  const handleUpgradePro = async () => {
    setLoading(true);
    try {
      // Simulate API call
      console.log("Upgrading to Pro...");
      setTimeout(() => {
        setLoading(false);
        setDialogMessage(t("Upgrade successful!"));
        setDialogOpen(true);
      }, 2000);
    } catch (e) {
      setDialogOpen(true);
      setDialogMessage(t("An error occurred while upgrading."));
      setLoading(false);
    }
  };

  const proFeatures = [
    t("Create unlimited web pages"),
    t("Utilize the entire advanced template"),
    t("Utilize AI tools with approximately 1000 credits"),
    t("24/7 support and design consultation"),
    t("All tools included: maps, countdown, animations, background music, photo album"),
  ];

  return (
    <Dialog
      className="crop-image-dialog"
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
      sx={{ padding: 0, borderRadius: "10px !important" }}
    >
      <DialogContent className="dialog-content" sx={{ padding: 0 }}>
        <Box
          sx={{
            padding: "0 !important",
            height: "100%",
            display: "flex",
            justifyContent: "space-between",
            borderRadius: "10px !important",
          }}
        >
          <Box sx={{ width: "40%", padding: "20px" }}>
            <Stack direction="row" sx={{ justifyContent: "center" }}>
              <Typography
                variant="h5"
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  fontSize: "14px",
                  marginLeft: "10px",
                }}
              >
                {t("Upgrade PRO subscription to use this feature")}
              </Typography>
            </Stack>

            <Typography
              variant="h6"
              sx={{
                display: "flex",
                alignItems: "left",
                fontSize: "14px",
                fontWeight: "bold",
                marginTop: "20px",
              }}
            >
              {t("Enjoy the following features with the PRO subscription")}
            </Typography>

            {proFeatures.map((content, index) => (
              <Stack
                key={index}
                direction="row"
                sx={{
                  mt: index === 0 ? "30px" : "20px",
                  minHeight: "30px",
                }}
              >
                <DoneIcon
                  fontSize="small"
                  sx={{
                    position: "relative",
                    color: theme.palette.primary.main,
                  }}
                />
                <Typography variant="h6" sx={{ ml: 1 }}>
                  {content}
                </Typography>
              </Stack>
            ))}

            <Grid
              item
              xs={12}
              sx={{
                mt: 5,
                alignItems: "center",
                justifyContent: "center",
                display: "flex",
              }}
            >
              <AnimateButton>
                <Button
                  disableElevation
                  fullWidth
                  size="medium"
                  sx={{ width: "100%" }}
                  onClick={handleSubmit(handleUpgradePro)}
                  variant="contained"
                  color="primary"
                >
                  {t("Upgrade pro now")}
                </Button>
              </AnimateButton>
            </Grid>
          </Box>

          <Box
            sx={{
              width: "60%",
              overflow: "hidden",
            }}
          >
            <img
              style={{
                width: "100%",
                height: "100%",
                overflow: "clip",
              }}
              src={authRightSide}
              alt="authImg"
            />
          </Box>
        </Box>
      </DialogContent>

      <BasicBackdrop open={loading} />
      <ErrorDialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        message={dialogMessage}
      />
    </Dialog>
  );
};

export default UpgradeUsagePlanForm;