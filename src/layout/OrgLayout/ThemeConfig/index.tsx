import { useDispatch } from "react-redux";
// material-ui
import { Box, Drawer, FormControl, FormControlLabel, Grid, Radio, RadioGroup, Typography } from "@mui/material";
import { useTheme } from "@mui/material/styles";
// third-party
import BasicBackdrop from "@/components/core/BasicBackdrop";
import BasicSnackbar from "@/components/core/BasicSnackbar";
import ErrorDialog from "@/components/core/ErrorDialog";
import { drawerZIndex } from "@/config";
import { RESPONSE_STATUS_OK } from "@/js/Constant";
import apiClient from "@/js/core/ApiClient";
import { useAppSelector } from "@/store";
import { openThemeConfigDrawer, setThemeColor, setThemeLanguage } from "@/store/reducers/themeConfig";
import { presetPalettes } from "@ant-design/colors";
import DoneIcon from "@mui/icons-material/Done";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import PerfectScrollbar from "react-perfect-scrollbar";
import MainCard from "../../../components/MainCard";

const THEME_COLORS = [
  { ...presetPalettes.blue, mainColor: "blue" },
  { ...presetPalettes.red, mainColor: "red" },
  { ...presetPalettes.purple, mainColor: "purple" },
  { ...presetPalettes.volcano, mainColor: "volcano" },
  { ...presetPalettes.green, mainColor: "green" },
  { ...presetPalettes.magenta, mainColor: "magenta" }
];

const ThemeConfig = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const dispatch = useDispatch();
  const themeConfig = useAppSelector((state) => state.themeConfig);

  const handleToggle = () => {
    dispatch(openThemeConfigDrawer({ isOpen: !themeConfig.isOpen }));
  };

  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const handleCloseSnackbar = (_: any, reason: string) => {
    if (reason === "clickaway") {
      return;
    }
    setOpenSnackbar(false);
  };

  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const handleCloseDialog = () => {
    setDialogOpen(false);
    setDialogMessage("");
  };

  const changeThemeColor = async (item: { primary: any }) => {
    try {
      const themeColor = {
        themeColor: item.primary
      };

      setLoading(true);
      const response = await apiClient.post("/users/change-theme-color", themeColor);

      if (response.code === RESPONSE_STATUS_OK) {
        dispatch(setThemeColor({ mainColor: item.primary }));
        setOpenSnackbar(true);
        setSnackbarMessage("Success change theme color");
      } else {
        setDialogOpen(true);
        setDialogMessage(t(response.message));
      }

      setLoading(false);
    } catch (e) {
      setLoading(false);
      setDialogOpen(true);
      setDialogMessage("Fail to change theme color. Please try again");
    }
  };

  const themeColor = THEME_COLORS;
  const selectThemeColor = (item: any) => {
    changeThemeColor(item);
  };

  const { i18n } = useTranslation();
  const changeThemeLanguage = async (value: string | undefined) => {
    try {
      const data = {
        themeLanguage: value
      };

      setLoading(true);
      const response = await apiClient.post("/users/change-theme-language", data);

      if (response.code === RESPONSE_STATUS_OK) {
        i18n.changeLanguage(value);
        dispatch(setThemeLanguage({ language: value }));
        setOpenSnackbar(true);
        setSnackbarMessage(t("Success change theme language"));
      } else {
        setDialogOpen(true);
        setDialogMessage(t(response.message));
      }

      setLoading(false);
    } catch (e) {
      setLoading(false);
      setDialogOpen(true);
      setDialogMessage("Fail to change theme language. Please try again");
    }
  };

  const selectThemeLanguage = (value: string) => {
    changeThemeLanguage(value);
  };

  return (
    <>
      <Drawer
        className="theme-config-drawer"
        anchor="right"
        onClose={handleToggle}
        open={themeConfig.isOpen}
        PaperProps={{
          sx: {
            width: 350
          }
        }}
        sx={{ zIndex: drawerZIndex + 5 }}
      >
        <Box sx={{ backgroundColor: theme.palette.primary.dark, height: "50px" }}>
          <Typography variant="h4" sx={{ pt: "12px", pl: 3, color: "#fff" }}>
            {t("Theme Customization")}
          </Typography>
        </Box>
        <PerfectScrollbar component="div">
          <Grid container spacing={3} sx={{ p: 3 }}>
            <Grid item xs={12}>
              <MainCard title={t("Color Scheme")}>
                <Grid container spacing={2} sx={{ pt: 1, pl: 1, pr: 1 }}>
                  {themeColor.map((item, index) => {
                    return (
                      <Grid
                        item
                        xs={3}
                        md={3}
                        key={index}
                        onClick={() => {
                          selectThemeColor(item);
                        }}
                      >
                        <Box
                          sx={{
                            background: item.primary,
                            borderRadius: "10px",
                            height: "50px",
                            width: "100%"
                          }}
                        >
                          {item.primary === themeConfig.config.color && (
                            <DoneIcon sx={{ color: "#fff", ml: "6px", mt: 1 }} fontSize="large" />
                          )}
                        </Box>
                      </Grid>
                    );
                  })}
                </Grid>
              </MainCard>
            </Grid>
            <Grid item xs={12}>
              <MainCard title={t("Language")}>
                <Box sx={{ width: "100%", p: 1 }}>
                  <FormControl>
                    <RadioGroup
                      aria-label="language"
                      value={themeConfig.config.language}
                      name="radio-buttons-group"
                      onChange={(e) => selectThemeLanguage(e.target.value)}
                    >
                      <FormControlLabel
                        value="vi"
                        control={<Radio />}
                        label="Vietnamese"
                        sx={{
                          "& .MuiSvgIcon-root": { fontSize: 28 },
                          "& .MuiFormControlLabel-label": {
                            color: theme.palette.grey[900]
                          }
                        }}
                      />
                      <FormControlLabel
                        value="en"
                        control={<Radio />}
                        label="English"
                        sx={{
                          "& .MuiSvgIcon-root": { fontSize: 28 },
                          "& .MuiFormControlLabel-label": {
                            color: theme.palette.grey[900]
                          }
                        }}
                      />
                    </RadioGroup>
                  </FormControl>
                </Box>
              </MainCard>
            </Grid>
          </Grid>
        </PerfectScrollbar>
      </Drawer>
      <BasicBackdrop open={loading} />
      <ErrorDialog open={dialogOpen} onClose={handleCloseDialog} message={dialogMessage} />
      <BasicSnackbar open={openSnackbar} onClose={handleCloseSnackbar} message={snackbarMessage} />
    </>
  );
};

export default ThemeConfig;
