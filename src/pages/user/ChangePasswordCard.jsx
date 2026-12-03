import React, { useState } from "react";
import {
  Box,
  Button,
  Divider,
  FormHelperText,
  Grid,
  IconButton,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  Stack,
  Typography
} from "@mui/material";
import { EyeInvisibleOutlined, EyeOutlined } from "@ant-design/icons";
import { useForm, Controller } from "react-hook-form";
import MainCard from "@/components/MainCard";
import ErrorDialog from "@/components/core/ErrorDialog";
import BasicBackdrop from "@/components/core/BasicBackdrop";
import BasicSnackbar from "@/components/core/BasicSnackbar";
import { useTranslation } from "react-i18next";
import apiClient from "@/js/core/ApiClient";
import { RESPONSE_STATUS_OK } from "@/js/Constant";

const ChangePasswordCard = () => {
  const { t } = useTranslation();
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const {
    handleSubmit,
    control,
    setError,
    formState: { isSubmitting, errors },
    watch
  } = useForm({
    defaultValues: {
      oldPassword: "",
      newPassword: "",
      confirmPassword: ""
    }
  });

  const handleClickShowPassword = (setter) => () => {
    console.log(setter);
    setter((show) => !show);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const onSubmit = handleSubmit(async (data) => {
    setLoading(true);
    try {
      const response = await apiClient.post("users/change-password", {
        oldPassword: data.oldPassword,
        newPassword: data.newPassword
      });

      if (response.code === RESPONSE_STATUS_OK) {
        // Show success message
        setOpenSnackbar(true);
        setSnackbarMessage(t("Success change password"));
      } else {
        setDialogOpen(true);
        setDialogMessage(t(response.message));
      }
    } catch (err) {
      setDialogOpen(true);
      setDialogMessage(t(response.message));
    } finally {
      setLoading(false);
    }
  });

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

  return (
    <MainCard spacing={3} title={t("Change Password")} border={true} boxShadow sx={{ height: "100%", pt: 0, mt: 4 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} lg={6}>
          <Box sx={{ pt: 0, pl: 0 }}>
            <Typography variant="h4">{t("Password Rule")}</Typography>

            <Typography variant="h6" sx={{ m: 2 }}>
              <li> {t("At least 8 characters")} </li>
            </Typography>

            <Divider />

            <Typography variant="h6" sx={{ m: 2 }}>
              <li> {t("At least 1 lower letter (a-z)")} </li>
            </Typography>

            <Divider />

            <Typography variant="h6" sx={{ m: 2 }}>
              <li> {t("At least 1 uppercase letter (A-Z)")} </li>
            </Typography>

            <Divider />

            <Typography variant="h6" sx={{ m: 2 }}>
              <li> {t("At least 1 number (0-9)")} </li>
            </Typography>

            <Divider />

            <Typography variant="h6" sx={{ m: 2 }}>
              <li> {t("At least 1 special characters")} </li>
            </Typography>
          </Box>
        </Grid>

        <Grid item xs={12} lg={6}>
          <Box sx={{ pl: 0, pr: 0 }}>
            {/* <Formik
              initialValues={{
                oldPassword: "",
                newPassword: "",
                confirmPassword: ""
              }}
              validationSchema={Yup.object().shape({
                newPassword: Yup.string().max(255).required("New Password is required"),
                confirmPassword: Yup.string()
                  .max(255)
                  .required("Confirm Password is required")
                  .oneOf([Yup.ref("newPassword"), null], t("Confirm Password must match New Password"))
              })}
              onSubmit={async (values, { setErrors, setStatus, setSubmitting, resetForm }) => {
                try {
                  const response = await apiClient.post("users/change-password", {
                    oldPassword: values.oldPassword,
                    newPassword: values.newPassword
                  });

                  if (response.code === RESPONSE_STATUS_OK) {
                    setStatus({ success: true });
                    setOpenSnackbar(true);
                    setSnackbarMessage("Success change password");
                    resetForm();
                  } else {
                    setStatus({ success: false });
                    setErrors({ submit: t(response.message) });
                    setSubmitting(false);
                  }

                  setSubmitting(false);
                } catch (err) {
                  setStatus({ success: false });
                  setErrors({ submit: t(err.message) });
                  setSubmitting(false);
                }
              }}
            >
              {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values }) => (
                
              )}
            </Formik> */}
            <form noValidate onSubmit={onSubmit}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Controller
                    name={"oldPassword"}
                    control={control}
                    rules={{
                      required: t("Old Password is required"),
                      maxLength: { value: 255, message: t("Old Password too long") }
                    }}
                    render={({ field, fieldState }) => (
                      <Stack spacing={1}>
                        <InputLabel>{t("Old Password")}</InputLabel>
                        <OutlinedInput
                          {...field}
                          fullWidth
                          error={!!errors.oldPassword}
                          id="oldPassword"
                          type={showOldPassword ? "text" : "password"}
                          name="oldPassword"
                          onChange={(e) => {
                            field.onChange(e);
                          }}
                          endAdornment={
                            <InputAdornment position="end">
                              <IconButton
                                aria-label="toggle old password visibility"
                                onClick={() => setShowOldPassword((prev) => !prev)}
                                // onMouseDown={handleMouseDownPassword}
                                edge="end"
                                size="large"
                              >
                                {showOldPassword ? <EyeOutlined /> : <EyeInvisibleOutlined />}
                              </IconButton>
                            </InputAdornment>
                          }
                          placeholder="******"
                        />
                        {errors.oldPassword && <FormHelperText error>{errors.oldPassword?.message}</FormHelperText>}
                      </Stack>
                    )}
                  ></Controller>
                </Grid>

                <Grid item xs={12} sx={{ mt: 1 }}>
                  <Controller
                    name={"newPassword"}
                    control={control}
                    rules={{
                      required: t("New Password is required"),
                      maxLength: { value: 255, message: t("New Password too long") }
                    }}
                    render={({ field, fieldState }) => (
                      <Stack spacing={1}>
                        <InputLabel>{t("New Password")}</InputLabel>
                        <OutlinedInput
                          {...field}
                          fullWidth
                          error={!!errors.newPassword}
                          id="newPassword"
                          type={showNewPassword ? "text" : "password"}
                          name="newPassword"
                          endAdornment={
                            <InputAdornment position="end">
                              <IconButton
                                aria-label="toggle password visibility"
                                onClick={() => setShowNewPassword((prev) => !prev)}
                                onMouseDown={handleMouseDownPassword}
                                edge="end"
                                size="large"
                              >
                                {showNewPassword ? <EyeOutlined /> : <EyeInvisibleOutlined />}
                              </IconButton>
                            </InputAdornment>
                          }
                          placeholder="******"
                          inputProps={{}}
                        />
                        {errors.newPassword && <FormHelperText error>{errors.newPassword?.message}</FormHelperText>}
                      </Stack>
                    )}
                  ></Controller>
                </Grid>

                <Grid item xs={12} sx={{ mt: 1 }}>
                  <Controller
                    name={"confirmPassword"}
                    control={control}
                    rules={{
                      validate: (value) => value === watch("newPassword") || t("Confirm Password must match New Password")
                    }}
                    render={({ field, fieldState }) => (
                      <Stack spacing={1}>
                        <InputLabel htmlFor="confirmPassword">{t("Confirm Password")}</InputLabel>
                        <OutlinedInput
                          {...field}
                          fullWidth
                          error={!!errors.password}
                          id="confirmPassword"
                          type={showConfirmPassword ? "text" : "password"}
                          name="confirmPassword"
                          onChange={(e) => {
                            field.onChange(e);
                          }}
                          endAdornment={
                            <InputAdornment position="end">
                              <IconButton
                                aria-label="toggle password visibility"
                                onClick={() => setShowConfirmPassword((prev) => !prev)}
                                onMouseDown={handleMouseDownPassword}
                                edge="end"
                                size="large"
                              >
                                {showConfirmPassword ? <EyeOutlined /> : <EyeInvisibleOutlined />}
                              </IconButton>
                            </InputAdornment>
                          }
                          placeholder="******"
                          inputProps={{}}
                        />
                        {errors.confirmPassword && <FormHelperText error>{errors.confirmPassword?.message}</FormHelperText>}
                      </Stack>
                    )}
                  ></Controller>
                </Grid>

                <Grid item xs={12} sx={{ mt: 3 }}>
                  <Stack spacing={10} sx={{ mt: 0 }} direction="row" justifyContent="flex-end">
                    <Button disableElevation type="submit" size="medium" color="primary" variant="contained" sx={{ width: "30%" }}>
                      {t("Update Password")}
                    </Button>
                  </Stack>
                </Grid>

                {errors.submit && (
                  <Grid item xs={12}>
                    <FormHelperText error>{errors.submit}</FormHelperText>
                  </Grid>
                )}
              </Grid>

              {isSubmitting && <BasicBackdrop open={true} />}
            </form>
          </Box>
        </Grid>

        <BasicBackdrop open={loading} />
        <ErrorDialog open={dialogOpen} onClose={handleCloseDialog} message={dialogMessage} />
        <BasicSnackbar open={openSnackbar} onClose={handleCloseSnackbar} message={snackbarMessage} />
      </Grid>
    </MainCard>
  );
};

export default ChangePasswordCard;
