import {
  Button,
  Dialog,
  DialogContent,
  Divider,
  FormHelperText,
  Grid,
  InputLabel,
  OutlinedInput,
  Stack,
  Typography,
  useMediaQuery
} from "@mui/material";
import AnimateButton from "@/components/extended/AnimateButton";
import ErrorDialog from "@/components/core/ErrorDialog";
import React, { useEffect, useRef, useState } from "react";
import apiClient from "@/js/core/ApiClient";
import { RESPONSE_STATUS_OK } from "@/js/Constant";
import Backdrop from "@mui/material/Backdrop";
import CircularProgress from "@mui/material/CircularProgress";
import { useLocation, useNavigate } from "react-router";
import { setDemoContext } from "@/store/reducers/pageBuilder";
import { useDispatch, useSelector } from "react-redux";
import BasicBackdrop from "@/components/core/BasicBackdrop";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import authRightSide from "@/assets/images/auth/authRightSide.jpeg";
import { useTheme } from "@mui/material/styles";
import { ReactComponent as Signup } from "@/assets/images/icons/signup.svg";
import { useEditor } from "@craftjs/core";
import { encodeBase64 } from "../../../utils/convert";
import { login } from "@/store/reducers/auth";
import { getBackendDomain } from "@/js/core/Domain";
import { getCookie } from "../../../js/core/Cookie";
import { useForm, Controller } from "react-hook-form";
import ReCAPTCHA from "react-google-recaptcha";

const AuthPopupForm = ({ open, onClose }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { currentTemplate } = useSelector((state) => state.pageBuilder);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setDialogMessage("");
  };

  const matchDownSM = useMediaQuery(theme.breakpoints.down("sm"));
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const { currentEvent, memberList } = useSelector((state) =>
    state.event && state.event.eventModuleData ? state.event.eventModuleData : null
  );

  const [showEnterCode, setShowEnterCode] = useState(false);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [recaptchaValue, setRecaptchaValue] = useState("");

  const handleRecaptchaChange = (value) => {
    setRecaptchaValue(value);
  };

  const token = getCookie("token");
  const smallTabRef = useRef(null);
  const googleHandler = async () => {
    const openSmallTab = (url) => {
      const width = 500; // Width of the small tab window
      const height = 500; // Height of the small tab window
      const left = window.screen.width / 2 - width / 2;
      const top = window.screen.height / 2 - height / 2;
      smallTabRef.current = window.open(url, "_blank", `width=${width}, height=${height}, left=${left}, top=${top}`);
    };

    const backendDomain = getBackendDomain();
    openSmallTab(backendDomain + "api/auth/login/google");
  };

  const { enabled, query, actions } = useEditor((state, query) => ({
    enabled: state.options.enabled
  }));

  const handleVerifyCode = async () => {
    setLoading(true);
    try {
      const sendCodeResponse = await apiClient.post("/auth/verify-code", {
        email: email,
        recaptchaValue: recaptchaValue,
        verifyCode: code
      });

      if (sendCodeResponse.code === RESPONSE_STATUS_OK) {
        dispatch(login(sendCodeResponse.data));
        dispatch(
          setDemoContext({
            demoView: true,
            currentContent: encodeBase64(query.serialize()),
            demoTemplate: currentTemplate
          })
        );
        navigate(`/template/${currentTemplate.id}/edit`);
      } else {
        setDialogOpen(true);
        setDialogMessage(t("Please resend code or check the email"));
      }
    } catch (err) {
      setDialogOpen(true);
      setDialogMessage(t("Please resend code or check the email"));
    }

    setLoading(false);
  };

  const handleSendVerifyCode = async () => {
    setLoading(true);

    try {
      const sendCodeResponse = await apiClient.post("/auth/send-verify-code", {
        email: email,
        recaptchaValue: recaptchaValue
      });

      if (sendCodeResponse.code === RESPONSE_STATUS_OK) {
        // do nothing
      } else {
        setDialogOpen(true);
        setDialogMessage(t("Please resend code or check the email"));
      }
    } catch (err) {
      setDialogOpen(true);
      setDialogMessage(t("Please resend code or check the email"));
    }

    setLoading(false);
  };

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
    reset,
    setValue
  } = useForm({
    defaultValues: {
      email: "",
      code: ""
    }
  });

  const onSubmit = async (values) => {
    try {
      const sendCodeResponse = await apiClient.post("/auth/send-verify-code", {
        email: values.email,
        demoContent: encodeBase64(query.serialize()),
        recaptchaValue: recaptchaValue
      });

      setEmail(values.email);

      if (sendCodeResponse.code === RESPONSE_STATUS_OK) {
        setShowEnterCode(true);
      } else {
        setError("submit", { message: t("Error when send verify code") });
      }
    } catch (err) {
      setError("submit", { message: err.message });
    }
  };

  return (
    <>
      <Dialog
        className="crop-image-dialog"
        open={open}
        onClose={onClose}
        fullWidth={true}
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
              borderRadius: "10px !important"
            }}
          >
            <Box sx={{ width: "40%", padding: "20px" }}>
              <Typography
                variant="h5"
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  fontSize: "20px"
                }}
              >
                {t("Login or sign up in a second")}
              </Typography>

              <Typography
                variant="h6"
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  marginTop: "10px",
                  textAlign: "center"
                }}
              >
                {t("Use your email to continue design with Let's Celebrate (totally free)")}
              </Typography>

              <form noValidate onSubmit={handleSubmit(onSubmit)}>
                <Grid item xs={12} sx={{ mt: 3 }}>
                  <Stack
                    direction="row"
                    spacing={matchDownSM ? 1 : 2}
                    justifyContent={matchDownSM ? "space-around" : "space-between"}
                    sx={{
                      "& .MuiButton-startIcon": {
                        mr: matchDownSM ? 0 : 1,
                        ml: matchDownSM ? 0 : -0.5
                      }
                    }}
                  >
                    <Button
                      variant="outlined"
                      color="secondary"
                      sx={{ backgroundColor: "#40576D12" }}
                      fullWidth={!matchDownSM}
                      startIcon={<img src={Google} alt="Google" />}
                      onClick={googleHandler}
                    >
                      {!matchDownSM && (
                        <Typography variant="h6" sx={{ color: "#000", fontWeight: "bold" }}>
                          {t("Continue with google")}
                        </Typography>
                      )}
                    </Button>
                  </Stack>
                </Grid>

                {!showEnterCode && (
                  <Grid container spacing={3} sx={{ marginTop: 2 }}>
                    <Grid item xs={12}>
                      <Stack spacing={1}>
                        <Divider>
                          <InputLabel htmlFor="email-login" sx={{ fontWeight: "bold", mb: 2 }}>
                            <Signup
                              style={{
                                position: "relative",
                                top: "5px",
                                marginRight: "5px"
                              }}
                            />
                            {t("Or continue with your work email")}
                          </InputLabel>
                        </Divider>
                        <Controller
                          name="email"
                          control={control}
                          rules={{
                            required: t("Email is required"),
                            pattern: {
                              value: /^([a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4})?$/,
                              message: t("Invalid email")
                            }
                          }}
                          render={({ field }) => (
                            <OutlinedInput
                              {...field}
                              id="email-login"
                              label="Email address"
                              fullWidth
                              error={!!errors?.email}
                              placeholder={t("Email address")}
                            />
                          )}
                        />
                        {errors.email && <FormHelperText error>{errors.email.message}</FormHelperText>}
                      </Stack>
                    </Grid>
                    <Grid item xs={12}>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center"
                        }}
                      >
                        <ReCAPTCHA sitekey={process.env.REACT_APP_RECAPTCHA_KEY} onChange={handleRecaptchaChange} />
                      </Box>
                    </Grid>
                  </Grid>
                )}
                {showEnterCode && (
                  <Grid container spacing={3} sx={{ marginTop: 2 }}>
                    <Grid item xs={12}>
                      <Stack spacing={1}>
                        <Controller
                          name="code"
                          control={control}
                          rules={{
                            required: t("Verification code is required")
                          }}
                          render={({ field }) => (
                            <OutlinedInput
                              {...field}
                              id="code"
                              label="Code"
                              fullWidth
                              error={!!errors?.code}
                              placeholder={t("Enter code")}
                            />
                          )}
                        />
                        {errors.code && <FormHelperText error>{errors.code.message}</FormHelperText>}
                      </Stack>
                    </Grid>
                    <Grid item xs={12}>
                      <Button fullWidth variant="contained" color="primary" sx={{ height: "48px" }} onClick={handleVerifyCode}>
                        {t("Verify")}
                      </Button>
                    </Grid>
                  </Grid>
                )}
                <AnimateButton>
                  <Button
                    fullWidth
                    variant="contained"
                    color="primary"
                    type="submit"
                    sx={{ height: "48px", mt: 2 }}
                    disabled={isSubmitting}
                  >
                    {t("Send Verification Code")}
                  </Button>
                </AnimateButton>
                {errors.submit && (
                  <FormHelperText error sx={{ mt: 2 }}>
                    {errors.submit.message}
                  </FormHelperText>
                )}
              </form>
            </Box>
          </Box>
        </DialogContent>
      </Dialog>

      {loading && (
        <Backdrop open={loading}>
          <CircularProgress />
        </Backdrop>
      )}

      <ErrorDialog open={dialogOpen} onClose={handleCloseDialog} message={dialogMessage} />
    </>
  );
};

export default AuthPopupForm;
