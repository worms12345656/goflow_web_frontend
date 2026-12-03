// material-ui
import { Avatar, Button, Stack, Typography } from "@mui/material";
// project import
import MainCard from "@/components/MainCard";
// assets
import AnimateButton from "@/components/extended/AnimateButton";
import { getLandingpageUrl } from "@/js/core/Domain";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import { useTranslation } from "react-i18next";
// ==============================|| DRAWER CONTENT - NAVIGATION CARD ||============================== //

const DrawerFooter = () => {
  const { t } = useTranslation();

  const handleClick = () => {
    const landingPageUrl = getLandingpageUrl();

    window.open(landingPageUrl);
  };

  const drawerFooter = (
    <MainCard sx={{ mt: 3, ml: 2, mr: 2 }}>
      <Stack alignItems="center" spacing={1}>
        <Avatar
          variant="rounded"
          sx={{
            color: "primary.main",
            border: "none",
            borderColor: "primary.main",
            bgcolor: "background.paper"
          }}
        >
          <AutoStoriesIcon />
        </Avatar>
        <Stack alignItems="center">
          <Typography variant="h5">{t("Contact us")}</Typography>
          <Typography variant="h6" color="secondary">
            {t("If you have any problems")}
          </Typography>
        </Stack>
        <AnimateButton>
          <Button variant="contained" size="small" onClick={handleClick}>
            {t("See now")}
          </Button>
        </AnimateButton>
      </Stack>
    </MainCard>
  );

  return drawerFooter;
};

export default DrawerFooter;
