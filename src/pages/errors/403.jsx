import { useNavigate } from "react-router-dom";
import { Box, Button, Stack, Typography } from "@mui/material";
import { useTranslation } from "react-i18next";
// import { t } from "i18next";

export default function ForbiddenError() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  return (
    <Box sx={{ width: "100%", backgroundColor: "#fff" }}>
      <Stack
        className="m-auto flex h-full w-full flex-col items-center justify-center gap-2"
        sx={{ margin: "auto", height: "100vh", width: "100%", alignItems: "center", justifyContent: "center" }}
      >
        <img src="./403.png" width={400} height={400}></img>
        <Typography component={"span"} sx={{ mt: 2, fontSize: 30 }}>
          {t("Oops! Your are not allow to enter here!")}
        </Typography>
        <Typography component={"span"} sx={{ fontSize: 30 }}>
          {t("Please try again!")}
        </Typography>
        <Stack direction={"row"} sx={{ marginTop: 6 }} gap={4}>
          <Button variant="contained" onClick={() => navigate("/orgs")} sx={{ fontSize: 20 }}>
            {t("Back to My Organizations")}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
