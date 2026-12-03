// material-ui
import MainCard from "@/components/MainCard";
import BasicDatePicker from "@/components/core/BasicDatePicker";
import ErrorDialog from "@/components/core/ErrorDialog";
import { Avatar, Button, Divider, Grid, InputLabel, OutlinedInput, Stack, Typography, Box, FormHelperText } from "@mui/material";
import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import PhoneEnabledOutlinedIcon from "@mui/icons-material/PhoneEnabledOutlined";
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import CenterFocusStrongIcon from "@mui/icons-material/CenterFocusStrong";
import apiClient from "../../js/core/ApiClient";
import { RESPONSE_STATUS_OK, SERVER_ERROR_MESSAGE } from "@/js/Constant";
import { saveUserInfo } from "@/store/reducers/auth";
import dayjs from "dayjs";
import BasicBackdrop from "@/components/core/BasicBackdrop";
import BasicSnackbar from "@/components/core/BasicSnackbar";
import { useTranslation } from "react-i18next";
import { convertFileUpload } from "@/js/core/FileProcesser";
import { fileApiClient } from "@/js/core/ApiClient";
import { Controller, useForm } from "react-hook-form";

const data = {
  id: 1,
  name: "tester",
  email: "tester@gmail.com",
  avatar: null,
  phone: "0941121212",
  dob: null,
  googleId: null,
  facebookId: null,
  status: 1,
  role: "member",
  data: {
    confirmEmail: false
  },
  createdAt: "2024-12-10T13:50:53.532Z",
  updatedAt: "2024-12-17T13:13:23.000Z",
  address: "Ha Noi",
  jobTitle: "Developer",
  themeColor: "#f5222d",
  language: null,
  confirmEmail: false,
  frontIdCard: null,
  backIdCard: null,
  paymentData: null
};

const ProfileCard = () => {
  const { t } = useTranslation();
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const { register, control, formState, handleSubmit, setValue } = useForm({
    defaultValues: {
      name: user?.name,
      email: user?.email,
      phone: user?.phone,
      dob: dayjs(user?.dob),
      address: user?.address,
      jobTitle: user?.jobTitle
    }
  });
  const errors = formState.errors;
  const onSubmit = handleSubmit(async (data) => {
    setLoading(true);

    try {
      const profileData = {
        name: data.name,
        phone: data.phone,
        jobTitle: data.jobTitle,
        address: data.address,
        dob: data.dob !== "" ? data.dob.format("DD-MM-YYYY") : ""
      };

      let response = await apiClient.post("/users/update-profile", profileData);

      if (response.code === RESPONSE_STATUS_OK) {
        dispatch(saveUserInfo(response.data));
        setOpenSnackbar(true);
        setSnackbarMessage(t("Success update user profile"));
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

  const fileAvatarRef = useRef(null);
  const handleUploadAvatar = () => {
    fileAvatarRef.current.click();
  };

  const handleAvatarChange = async (event) => {
    const avatar = event.target.files[0];

    setLoading(true);

    try {
      const data = new FormData();

      const avatarBlob = await convertFileUpload(avatar);
      data.append("avatar", avatarBlob, avatar.name);

      let response = await fileApiClient.post("/users/upload-avatar", data);
      if (response.code === RESPONSE_STATUS_OK) {
        dispatch(saveUserInfo(response.data));
        setOpenSnackbar(true);
        setSnackbarMessage(t("Success upload user avatar"));
      } else {
        setDialogOpen(true);
        setDialogMessage(t(response.message));
      }
    } catch (e) {
      setDialogOpen(true);
      setDialogMessage(t(SERVER_ERROR_MESSAGE));
    }

    setLoading(false);
  };

  useEffect(() => {
    setValue("name", user?.name);
    setValue("email", user?.email);
    setValue("phone", user?.phone);
    setValue("dob", dayjs(user?.dob));
    setValue("address", user?.address);
    setValue("jobTitle", user?.jobTitle);
  }, [user]);

  return (
    <Grid className="profile-card-container" container spacing={3}>
      <Grid item xs={12} lg={3} md={4} sm={12}>
        <MainCard
          border={true}
          boxShadow
          sx={{ height: "100%", pt: 0, mt: 4, pl: 2, pr: 2 }}
          // title={t('Avatar')}
        >
          <Box
            htmlFor="upload-avatar"
            // onClick={handleUploadAvatar}
            className="user-avatar-container"
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: "2rem"
            }}
          >
            <Avatar
              className="user-avatar"
              src={user ? user.avatar : ""}
              style={{
                width: "8rem",
                height: "8rem"
              }}
              alt="Avatar"
            ></Avatar>
            <Box className="upload-avatar-icon" sx={{ display: "none" }}>
              <CenterFocusStrongIcon />
              <input
                ref={fileAvatarRef}
                accept=".png,.jpg,.jpeg"
                id="upload-avatar"
                type="file"
                style={{ display: "none" }}
                onChange={handleAvatarChange}
              />
            </Box>
          </Box>
          <Typography variant="h5" align="center" sx={{ mb: 3 }}>
            {user ? user?.name : ""}
          </Typography>

          <Divider></Divider>
          <Typography variant="h4" align="center" color="primary" sx={{ mt: 2 }}>
            {t("Personal Contact")}
          </Typography>

          <Grid container justifyContent="space-between" spacing={3} style={{ marginTop: "8px" }}>
            <Grid item xs={2}>
              <PhoneEnabledOutlinedIcon />
            </Grid>
            <Grid item xs={10}>
              <Typography variant="body1" textAlign={"end"}>
                {user && user.phone ? user.phone : t("No Information")}
              </Typography>
            </Grid>
          </Grid>
          <Grid container justifyContent="space-between" spacing={1} style={{ marginTop: "2px" }}>
            <Grid item xs={2}>
              <MailOutlineIcon />
            </Grid>
            <Grid item xs={10}>
              <Typography variant="body1" textAlign={"end"}>
                {user && user.email ? user.email : t("No Information")}
              </Typography>
            </Grid>
          </Grid>
          <Grid container justifyContent="space-between" spacing={1} style={{ marginTop: "2px" }}>
            <Grid item xs={2}>
              <WorkOutlineOutlinedIcon />
            </Grid>
            <Grid item xs={10}>
              <Typography variant="body1" textAlign={"end"}>
                {user && user.jobTitle ? user.jobTitle : t("No Information")}
              </Typography>
            </Grid>
          </Grid>
        </MainCard>
      </Grid>

      <Grid item xs={12} lg={9} md={8} sm={12}>
        <MainCard title={t("Change Personal Information")} border={true} boxShadow sx={{ height: "100%", pt: 0, mt: 4 }}>
          <form onSubmit={onSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12} md={6} sx={{ pt: 0 }}>
                <Stack spacing={1} sx={{ ml: 2 }}>
                  <InputLabel>{t("Name*")}</InputLabel>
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
                          id="email"
                          type="text"
                          placeholder={t("Name")}
                          onChange={(e) => {
                            field.onChange(e);
                          }}
                          error={!!errors.email}
                        />
                        {errors.email && <FormHelperText error>{errors.name?.message}</FormHelperText>}
                      </>
                    )}
                  />
                </Stack>
                <Stack spacing={1} sx={{ ml: 2, mt: 2 }}>
                  <InputLabel>{t("Job Title*")}</InputLabel>
                  <Controller
                    name="jobTitle"
                    control={control}
                    rules={{
                      required: t("Job title is required"),
                      maxLength: { value: 255, message: t("Job title too long") }
                    }}
                    render={({ field, fieldState }) => (
                      <>
                        <OutlinedInput
                          {...field}
                          id="jobTitle"
                          type="text"
                          placeholder={t("Job Title")}
                          onChange={(e) => {
                            field.onChange(e);
                          }}
                          error={!!errors.jobTitle}
                        />
                        {errors.jobTitle && <FormHelperText error>{errors.jobTitle?.message}</FormHelperText>}
                      </>
                    )}
                  />
                </Stack>
                <Stack spacing={1} sx={{ ml: 2, mt: 2 }}>
                  <InputLabel>{t("Phone*")}</InputLabel>
                  <Controller
                    name="phone"
                    control={control}
                    rules={{
                      required: t("Phone is required"),
                      pattern: {
                        value: /^(\+84|0)(3|5|7|8|9)([0-9]{8})$/,
                        message: t("Must be a valid phone number")
                      }
                    }}
                    render={({ field, fieldState }) => (
                      <>
                        <OutlinedInput
                          {...field}
                          id="phone"
                          type="text"
                          placeholder={t("Phone")}
                          onChange={(e) => {
                            field.onChange(e);
                          }}
                          error={!!errors.phone}
                        />
                        {errors.phone && <FormHelperText error>{errors.phone?.message}</FormHelperText>}
                      </>
                    )}
                  />
                </Stack>
              </Grid>
              <Grid item xs={12} md={6} sx={{ pt: 0 }}>
                <Stack spacing={1} sx={{ ml: 2 }}>
                  <InputLabel>{t("Email*")}</InputLabel>
                  <Controller
                    name="email"
                    control={control}
                    rules={{
                      required: t("Email is required"),
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: t("Must be a valid email")
                      }
                    }}
                    render={({ field, fieldState }) => (
                      <>
                        <OutlinedInput
                          {...field}
                          id="email"
                          type="text"
                          placeholder={t("Email")}
                          onChange={(e) => {
                            field.onChange(e);
                          }}
                          readOnly
                          error={!!errors.email}
                        />
                        {errors.email && <FormHelperText error>{errors.email?.message}</FormHelperText>}
                      </>
                    )}
                  />
                </Stack>
                <Stack spacing={1} sx={{ ml: 2, mt: 2 }}>
                  <InputLabel>{t("Date Of Birth")}</InputLabel>
                  {/* <BasicDatePicker value={dob} onChange={(e) => setDob(e)} /> */}
                  <Controller
                    name="dob"
                    control={control}
                    rules={{
                      required: t("DOB is required")
                    }}
                    render={({ field, fieldState }) => (
                      <>
                        <BasicDatePicker
                          {...field}
                          id="dob"
                          onChange={(e) => {
                            field.onChange(e);
                          }}
                          error={!!errors.dob}
                        />
                        {errors.dob && <FormHelperText error>{errors.dob?.message}</FormHelperText>}
                      </>
                    )}
                  />
                </Stack>
                <Stack spacing={1} sx={{ ml: 2, mt: 2 }}>
                  <InputLabel>{t("Address")}</InputLabel>
                  <Controller
                    name="address"
                    control={control}
                    rules={{
                      required: t("Address is required")
                    }}
                    render={({ field, fieldState }) => (
                      <>
                        <OutlinedInput
                          {...field}
                          id="address"
                          type="text"
                          placeholder={t("Address")}
                          onChange={(e) => {
                            field.onChange(e);
                          }}
                          error={!!errors.address}
                        />
                        {errors.address && <FormHelperText error>{errors.address?.message}</FormHelperText>}
                      </>
                    )}
                  />
                </Stack>
              </Grid>
            </Grid>
            <Stack spacing={10} sx={{ mt: 4 }} direction="row" justifyContent="flex-end">
              <Button type="submit" size="medium" color="primary" variant="contained" sx={{ width: "20%" }}>
                {t("Update Profile")}
              </Button>
            </Stack>
          </form>
        </MainCard>
      </Grid>

      <BasicBackdrop open={loading} />
      <ErrorDialog open={dialogOpen} onClose={handleCloseDialog} message={dialogMessage} />
      <BasicSnackbar open={openSnackbar} onClose={handleCloseSnackbar} message={snackbarMessage} />
    </Grid>
  );
};

export default ProfileCard;
