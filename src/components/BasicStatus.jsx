import { useTranslation } from "react-i18next";
import { Chip, useTheme } from "@mui/material";

export const BasicStatus = ({ status, sx }) => {
  const { t } = useTranslation();
  if (status === "active") {
    return <Chip sx={sx} label={t("Active")} color={"success"} />;
  } else if (status === "pending") {
    return <Chip sx={sx} label={t("Pending")} color={"warning"} />;
  }
  return <Chip sx={sx} label={t("Undefined")} color={"info"} />;
};

export const BasicRole = ({ role, sx, color }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  if (role === "admin") {
    return <Chip variant="outlined" sx={sx} label={t("My Role: Admin")} />;
  } else if (role === "member") {
    return <Chip variant="outlined" sx={sx} label={t("My Role: Member")} />;
  }
  return <Chip variant="outlined" sx={sx} label={t("Undefined")} />;
};
