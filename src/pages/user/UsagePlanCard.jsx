// material-ui
import {
  Box,
  Divider,
  InputLabel,
  OutlinedInput,
  Grid,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Tooltip,
  Typography,
  useTheme
} from "@mui/material";
import React, { useRef, useState } from "react";
import MainCard from "@/components/MainCard";
import "dayjs/locale/vi";
import "style/pages/user/UsagePlanCard.css";
import apiClient from "../../js/core/ApiClient";
import BasicSnackbar from "../../components/core/BasicSnackbar";
import { RESPONSE_STATUS_OK, SERVER_ERROR_MESSAGE } from "@/js/Constant";
import ErrorDialog from "../../components/core/ErrorDialog";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import { Button } from "@mui/material";
import DoneIcon from "@mui/icons-material/Done";
import Stack from "@mui/material/Stack";
import { useNavigate } from "react-router";
import SelectTemplateForm from "./SelectTemplateForm";
import { checkGlobalDomain } from "@/js/core/Domain";
import BasicBackdrop from "@/components/core/BasicBackdrop";

const UsagePlanCard = ({ usagePlan, discountCode }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const navigate = useNavigate();

  // dialog
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const handleCloseDialog = () => {
    setDialogOpen(false);
    setDialogMessage("");
  };

  // snackbar
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const handleCloseSnackbar = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpenSnackbar(false);
  };

  const [loading, setLoading] = useState(false);

  const [activeSubscription, setActiveSubscription] = useState(null);
  // get active subscription
  useEffect(() => {
    const getActiveSubscription = async () => {
      try {
        let response = await apiClient.get(`subscriptions/active-subscription-of-user`);
        if (response.code === RESPONSE_STATUS_OK) {
          setActiveSubscription(response.data.subscription);
        }
      } catch (e) {
        setActiveSubscription(null);
      }
    };

    getActiveSubscription();
  }, []);

  const handleGetDiscountCode = () => {
    window.open("https://www.facebook.com/letscelebratevn");
  };

  const handleGetStarted = async () => {
    if (!activeSubscription) {
      try {
        const data = {
          usagePlanId: usagePlan.id
        };

        let response = await apiClient.post(`subscriptions/subscribe`, data);
        if (response.code === RESPONSE_STATUS_OK) {
          setOpenSnackbar(true);
          setSnackbarMessage("Success subscribe usage plan");
        }
      } catch (e) {
        setDialogOpen(true);
        setDialogMessage(t(SERVER_ERROR_MESSAGE));
      }
    }

    navigate("/pages/my-pages");
  };

  const handleUpgradeProZalo = async () => {
    setLoading(true);
    try {
      const data = {
        usagePlanType: "pro",
        usagePlanInfo: {},
        discountCode: discountCode
      };
      let response = await apiClient.post("/zalo/zalopay", data);
      if (response.code === RESPONSE_STATUS_OK) {
        window.open(response.data.zalopay.order_url);
      }
    } catch (e) {
      console.log("error", e);
    }
    setLoading(false);
  };
  const handleUpgradeProLemon = async () => {
    // lemon
    setLoading(true);
    try {
      const checkoutData = {
        usagePlan: "pro"
      };
      let response = await apiClient.post(`payment/lemon/checkout`, checkoutData);
      if (response.code === RESPONSE_STATUS_OK) {
        window.open(response.data.payment.checkoutUrl);
      }
    } catch (e) {
      console.log("Error here - need to redirect");
    }
    setLoading(false);
  };

  const handleUpgradePro = async () => {
    const isGlobal = checkGlobalDomain();
    if (isGlobal) {
      await handleUpgradeProLemon();
    } else {
      await handleUpgradeProZalo();
    }
  };

  const handleUpgradePlusLemon = async () => {
    setLoading(true);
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
    setLoading(false);
  };
  const handleUpgradePlusZalo = async () => {
    try {
      const data = {
        usagePlanType: "plus",
        usagePlanInfo: {
          templateName: "",
          templateIds: ""
        }
      };
      let response = await apiClient.post("/zalo/zalopay", data);
      if (response.code === RESPONSE_STATUS_OK) {
        window.open(response.data.zalopay.order_url);
      }
    } catch (e) {
      console.log("error", e);
    }
  };

  const handleUpgradePlus = async () => {
    const isGlobal = checkGlobalDomain();
    if (isGlobal) {
      await handleUpgradePlusLemon();
    } else {
      setOpenSelectTemplateForm(true);
    }
  };

  const proBackgroundImage = "linear-gradient(transparent,transparent 8px,#fff 0),linear-gradient(90deg,#00c4cc,#7d2ae8)";

  let subTitle = t(`Default subscription for couples, perfect for testing our service`);
  let usagePlanPrice = "Free";
  let supportedFeatures = (
    <Box sx={{ mt: 2 }}>
      <Stack direction="row" sx={{ minHeight: "50px" }}>
        <DoneIcon
          sx={{
            position: "relative",
            bottom: "2px",
            color: theme.palette.primary.main
          }}
        >
          {" "}
        </DoneIcon>
        <Typography sx={{ ml: 2 }} color="secondary">
          {t("Create 01 website page")}
        </Typography>
      </Stack>
      <Stack direction="row" sx={{ mt: "5px", minHeight: "30px" }}>
        <DoneIcon
          sx={{
            position: "relative",
            bottom: "2px",
            color: theme.palette.primary.main
          }}
        >
          {" "}
        </DoneIcon>
        <Typography sx={{ ml: 2 }} color="secondary">
          {t("Use the free template")}
        </Typography>
      </Stack>
      <Stack direction="row" sx={{ mt: "5px", minHeight: "50px" }}>
        <DoneIcon
          sx={{
            position: "relative",
            bottom: "2px",
            color: theme.palette.primary.main
          }}
        >
          {" "}
        </DoneIcon>
        <Typography sx={{ ml: 2 }} color="secondary">
          {t("Website hosting for 6 months")}
        </Typography>
      </Stack>
      <Stack direction="row" sx={{ mt: "5px", minHeight: "50px" }}>
        <DoneIcon
          sx={{
            position: "relative",
            bottom: "2px",
            color: theme.palette.primary.main
          }}
        >
          {" "}
        </DoneIcon>
        <Typography sx={{ ml: 2 }} color="secondary">
          {t("Try AI tools ~ 200 credits")}
        </Typography>
      </Stack>
    </Box>
  );
  let registeredButton = (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
      <Button sx={{}} variant="contained" color="secondary" onClick={handleGetStarted}>
        {activeSubscription && activeSubscription.usagePlan.type === "basic" ? t("Registered") : t("Get started")}
      </Button>
    </Box>
  );

  let getDiscountCodeButton = (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
      <Button sx={{}} variant="contained" color="primary" onClick={handleGetDiscountCode}>
        {t("Contact us to get code")}
      </Button>
    </Box>
  );

  if (usagePlan.type === "plus") {
    subTitle = t("Choose 1 premium template and have unlimited access to wedding planning features");
    usagePlanPrice = t("15$");
    supportedFeatures = (
      <Box sx={{ mt: 2 }}>
        <Stack direction="row" sx={{ minHeight: "30px" }}>
          <DoneIcon
            sx={{
              position: "relative",
              bottom: "2px",
              color: theme.palette.primary.main
            }}
          >
            {" "}
          </DoneIcon>
          <Typography sx={{ ml: 2, textAlign: "justify" }} color="secondary">
            {t("Create 05 website pages")}
          </Typography>
        </Stack>
        <Stack direction="row" sx={{ mt: "5px", minHeight: "30px" }}>
          <DoneIcon
            sx={{
              position: "relative",
              bottom: "2px",
              color: theme.palette.primary.main
            }}
          >
            {" "}
          </DoneIcon>
          <Typography sx={{ ml: 2, textAlign: "justify" }} color="secondary">
            {t("Choose and use 01 advanced template")}
          </Typography>
        </Stack>
        <Stack direction="row" sx={{ mt: "5px", minHeight: "30px" }}>
          <DoneIcon
            sx={{
              position: "relative",
              bottom: "2px",
              color: theme.palette.primary.main
            }}
          >
            {" "}
          </DoneIcon>
          <Typography sx={{ ml: 2, textAlign: "justify" }} color="secondary">
            {t("Website hosting for 02 years")}
          </Typography>
        </Stack>
        <Stack direction="row" sx={{ mt: "5px", minHeight: "30px" }}>
          <DoneIcon
            sx={{
              position: "relative",
              bottom: "2px",
              color: theme.palette.primary.main
            }}
          >
            {" "}
          </DoneIcon>
          <Typography sx={{ ml: 2, textAlign: "justify" }} color="secondary">
            {t("Use AI tools ~ 500 credits")}
          </Typography>
        </Stack>
        <Stack direction="row" sx={{ mt: "5px", minHeight: "30px" }}>
          <DoneIcon
            sx={{
              position: "relative",
              bottom: "2px",
              color: theme.palette.primary.main
            }}
          >
            {" "}
          </DoneIcon>
          <Typography sx={{ ml: 2, textAlign: "justify" }} color="secondary">
            {t("Limit number of photos uploaded: 50 photos")}
          </Typography>
        </Stack>
        <Stack direction="row" sx={{ mt: "5px", minHeight: "30px" }}>
          <DoneIcon
            sx={{
              position: "relative",
              bottom: "2px",
              color: theme.palette.primary.main
            }}
          >
            {" "}
          </DoneIcon>
          <Typography sx={{ ml: 2, textAlign: "justify" }} color="secondary">
            {t("Planning features: tasklist, budget, timeline, guest")}
          </Typography>
        </Stack>
      </Box>
    );
    let color = activeSubscription && activeSubscription.usagePlan.type === "pro" ? "secondary" : "primary";
    let isNotActiveButton =
      activeSubscription && (activeSubscription.usagePlan.type === "plus" || activeSubscription.usagePlan.type === "pro");
    registeredButton = (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
        <Button sx={{}} variant="contained" color={color} onClick={handleUpgradePlus} disabled={isNotActiveButton}>
          {activeSubscription && activeSubscription.usagePlan.type === "plus" ? t("Registered") : t("Upgrade")}
        </Button>
      </Box>
    );
  }

  if (usagePlan.type === "pro") {
    subTitle = t("Unlimited access to all features in our platform");
    usagePlanPrice = t("29$");
    supportedFeatures = (
      <Box sx={{ mt: 2 }}>
        <Stack direction="row" sx={{ minHeight: "30px" }}>
          <DoneIcon
            sx={{
              position: "relative",
              bottom: "2px",
              color: theme.palette.primary.main
            }}
          >
            {" "}
          </DoneIcon>
          <Typography sx={{ ml: 2 }} color="secondary">
            {t("Create unlimited websites")}
          </Typography>
        </Stack>
        <Stack direction="row" sx={{ mt: "5px", minHeight: "30px" }}>
          <DoneIcon
            sx={{
              position: "relative",
              bottom: "2px",
              color: theme.palette.primary.main
            }}
          >
            {" "}
          </DoneIcon>
          <Typography sx={{ ml: 2 }} color="secondary">
            {t("Use the entire advanced template")}
          </Typography>
        </Stack>
        <Stack direction="row" sx={{ mt: "5px", minHeight: "30px" }}>
          <DoneIcon
            sx={{
              position: "relative",
              bottom: "2px",
              color: theme.palette.primary.main
            }}
          >
            {" "}
          </DoneIcon>
          <Typography sx={{ ml: 2 }} color="secondary">
            {t("Lifetime website hosting")}
          </Typography>
        </Stack>
        <Stack direction="row" sx={{ mt: "5px", minHeight: "30px" }}>
          <DoneIcon
            sx={{
              position: "relative",
              bottom: "2px",
              color: theme.palette.primary.main
            }}
          >
            {" "}
          </DoneIcon>
          <Typography sx={{ ml: 2 }} color="secondary">
            {t("Using AI tools ~ 1000 credits")}
          </Typography>
        </Stack>
        <Stack direction="row" sx={{ mt: "5px", minHeight: "30px" }}>
          <DoneIcon
            sx={{
              position: "relative",
              bottom: "2px",
              color: theme.palette.primary.main
            }}
          >
            {" "}
          </DoneIcon>
          <Typography sx={{ ml: 2 }} color="secondary">
            {t("Unlimited number of photos uploaded")}
          </Typography>
        </Stack>
        <Stack direction="row" sx={{ mt: "5px", minHeight: "30px" }}>
          <DoneIcon
            sx={{
              position: "relative",
              bottom: "2px",
              color: theme.palette.primary.main
            }}
          >
            {" "}
          </DoneIcon>
          <Typography sx={{ ml: 2, textAlign: "justify" }} color="secondary">
            {t("Planning features: tasklist, budget, timeline, guest")}
          </Typography>
        </Stack>
      </Box>
    );
    let color = activeSubscription && activeSubscription.usagePlan.type === "pro" ? "secondary" : "primary";
    let isNotActiveButton = activeSubscription && activeSubscription.usagePlan.type === "pro";
    registeredButton = (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
        <Button sx={{}} variant="contained" color={color} onClick={handleUpgradePro} disabled={isNotActiveButton}>
          {activeSubscription && activeSubscription.usagePlan.type === "pro" ? t("Registered") : t("Upgrade")}
        </Button>
      </Box>
    );
  }

  const [openSelectTemplateForm, setOpenSelectTemplateForm] = useState(false);
  const handleOpenSelectTemplateForm = () => {
    setOpenSelectTemplateForm(true);
  };
  const handleCloseSelectTemplateForm = () => {
    setOpenSelectTemplateForm(false);
  };

  return usagePlan ? (
    <Grid
      className="usagePlan-card-container"
      item
      xs={12}
      md={12}
      lg={4}
      spacing={3}
      style={{
        position: "relative",
        justifyContent: "center"
      }}
    >
      <MainCard
        border={false}
        boxShadow
        sx={{
          position: "relative",
          backgroundImage: usagePlan.type === "pro" ? proBackgroundImage : ""
        }}
      >
        <Typography variant="h4">{usagePlan.name}</Typography>
        <Typography color="secondary" sx={{ mt: "5px", minHeight: "50px" }}>
          {subTitle}
        </Typography>

        <Typography variant="h2" sx={{ mt: 3, display: "flex", justifyContent: "center" }}>
          {usagePlanPrice}
        </Typography>

        <Typography sx={{ fontWeight: "bold", mt: 3 }} variant="h5" color="#0d1216db">
          {t(`Feature you'll love`)}
        </Typography>

        {supportedFeatures}

        {/*<Stack*/}
        {/*    className='discount'*/}
        {/*    direction="row"*/}
        {/*    justifyContent="space-evenly"*/}
        {/*    alignItems="center"*/}
        {/*    spacing={1}*/}
        {/*    sx={{mt: 3, mb: 1, width: '100%'}}*/}
        {/*>*/}
        {/*    <InputLabel htmlFor="discount" style={{fontWeight: 'bold'}}> {t(`Discount code`)} 20%</InputLabel>*/}
        {/*    <OutlinedInput*/}
        {/*		id="discount"*/}
        {/*		value={discountCode}*/}
        {/*		name="discount"*/}
        {/*        onChange={(e)=>{setDiscountCode(e.target.value)}}*/}
        {/*	/>*/}
        {/*	/!*{getDiscountCodeButton}*!/*/}
        {/*</Stack>*/}

        {registeredButton}
      </MainCard>

      <SelectTemplateForm open={openSelectTemplateForm} onClose={handleCloseSelectTemplateForm} discountCode={discountCode} />
      <BasicBackdrop open={loading} />

      <ErrorDialog open={dialogOpen} onClose={handleCloseDialog} message={dialogMessage} />
      <BasicSnackbar open={openSnackbar} onClose={handleCloseSnackbar} message={snackbarMessage} />
    </Grid>
  ) : null;
};

export default UsagePlanCard;
