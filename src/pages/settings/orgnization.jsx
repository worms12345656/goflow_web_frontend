import { useState, useEffect } from "react";
// material-ui
import { useTableAction } from "@/utils/pagination";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import { styled, useTheme } from "@mui/material/styles";
import { useTranslation } from "react-i18next";
import {
  Stack,
  TextField,
  Typography,
  Card,
  Grid,
  Button,
  Box,
  Avatar,
  Divider,
  OutlinedInput,
  InputLabel,
  FormHelperText
} from "@mui/material";
import Logo from "@/components/Logo/Logo";
import MainCard from "@/components/MainCard";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import PhoneEnabledOutlinedIcon from "@mui/icons-material/PhoneEnabledOutlined";
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import CenterFocusStrongIcon from "@mui/icons-material/CenterFocusStrong";
import apiClient from "@/js/core/ApiClient";
import { useParams } from "react-router";
import { RESPONSE_STATUS_OK } from "@/js/Constant";
import { CategoryOutlined, DescriptionOutlined } from "@mui/icons-material";
import { Controller, useForm } from "react-hook-form";
import BasicBackdrop from "@/components/core/BasicBackdrop";
import ErrorDialog from "@/components/core/ErrorDialog";
import BasicSnackbar from "@/components/core/BasicSnackbar";

const SettingOrganization = () => {
  const { t } = useTranslation();
  const [allRecord, setAllRecord] = useState(true);
  const theme = useTheme();
  const [data, setData] = useState();
  const { orgId } = useParams();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false);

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

  const { register, control, formState, handleSubmit, setValue } = useForm({
    defaultValues: {
      id: "",
      name: "",
      description: "",
      category: ""
    }
  });

  const onSubmit = handleSubmit(async (data) => {
    setLoading(true);

    try {
      const org = {
        id: data.id,
        name: data.name,
        description: data.description,
        category: data.category
      };

      let response = await apiClient.post("/orgs/update", org);

      if (response.code === RESPONSE_STATUS_OK) {
        setOpenSnackbar(true);
        setSnackbarMessage(t("Success update org profile"));
        setData(response.data.org);
      } else {
        setDialogOpen(true);
        setDialogMessage(t(response.message));
      }
    } catch (e) {
      setDialogOpen(true);
      setDialogMessage(t(SERVER_ERROR_MESSAGE));
    } finally {
      setLoading(false);
    }
  });

  const errors = formState.errors;

  useEffect(() => {
    const getOrganizationData = async () => {
      // dispatch(setMembers(mockRows));
      const response = await apiClient.get(`/orgs/get?orgId=${orgId}`);
      if (response.code === RESPONSE_STATUS_OK) {
        // setMembers(response.data);
        setData(response.data.org);
        setValue("id", response.data.org.id);
        setValue("name", response.data.org.name);
        setValue("description", response.data.org.description);
        setValue("category", response.data.org.category);
      } else {
        navigate("/500");
      }
    };

    getOrganizationData();
  }, []);

  return (
    <Box sx={{ pt: 4 }}>
      <Grid direction={"row"} container spacing={3}>
        {/* <Logo /> */}
        <Grid item xs={12} lg={4} md={4} sm={12}>
          <Card
            sx={{
              height: "100%",
              pl: 2,
              pr: 2,
              pt: 2,
              borderRadius: "16px",
              boxShadow: "inherit",
              border: "1px solid",
              borderColor: "#e6ebf1"
            }}
          >
            <Typography variant="h5" align="center" sx={{ mb: 3 }}>
              {data ? data.name : "...Loading"}
            </Typography>
            <Divider></Divider>

            <Typography variant="h4" align="center" color="primary" sx={{ mt: 2 }}>
              {t("Information")}
            </Typography>

            <Grid container justifyContent="space-between" spacing={1} style={{ marginTop: "8px" }}>
              <Grid item xs={2}>
                <DescriptionOutlined />
              </Grid>
              <Grid item xs={10}>
                <Typography variant="body1" textAlign={"end"}>
                  {" "}
                  {data ? data.description : t("No Information")}
                </Typography>
              </Grid>
            </Grid>
            <Grid container justifyContent="space-between" spacing={1} style={{ marginTop: "2px" }}>
              <Grid item xs={2}>
                <CategoryOutlined />
              </Grid>
              <Grid item xs={10}>
                <Typography variant="body1" textAlign={"end"}>
                  {data ? data.category : t("No Information")}
                </Typography>
              </Grid>
            </Grid>
          </Card>
        </Grid>
        <Grid item xs={12} lg={8} md={8} sm={12}>
          <MainCard title={t("Organization Information")} sx={{ borderRadius: "16px", height: "100%" }}>
            <Grid container sx={{ marginBottom: 2 }} rowSpacing={2}>
              <Grid item xs={12} md={12}>
                <Stack spacing={1}>
                  <InputLabel>{`${t("Organization Name")}*`}</InputLabel>
                  <Controller
                    name="name"
                    control={control}
                    rules={{
                      required: t("Name is required"),
                      maxLength: { value: 255, message: t("Name too long") }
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
              </Grid>
              <Grid item xs={12} md={12}>
                <Stack spacing={1}>
                  <InputLabel>{t("Description*")}</InputLabel>
                  <Controller
                    name="description"
                    control={control}
                    rules={{
                      required: t("Description is required"),
                      maxLength: { value: 255, message: t("Description too long") }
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
              </Grid>
              <Grid item xs={12} md={12}>
                <Stack spacing={1}>
                  <InputLabel>{`${t("Organization Category")}*`}</InputLabel>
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
              </Grid>
            </Grid>
            <Stack direction="row" justifyContent="flex-end" sx={{ pt: 2 }}>
              <Button variant="outlined" onClick={onSubmit}>
                Cập nhật
              </Button>
            </Stack>
          </MainCard>
        </Grid>
        <BasicBackdrop open={loading} />
        <ErrorDialog open={dialogOpen} onClose={handleCloseDialog} message={dialogMessage} />
        <BasicSnackbar open={openSnackbar} onClose={handleCloseSnackbar} message={snackbarMessage} />
      </Grid>
    </Box>
  );
};

export default SettingOrganization;
