import { Typography, Stack } from "@mui/material";
import { useTranslation } from "react-i18next";

export function Information({ children, sx, ...args }) {
  const { t } = useTranslation();
  return (
    <Typography sx={{ fontWeight: 400, fontSize: "16px", ...sx }} {...args}>
      {children ? children : t("No Information")}
    </Typography>
  );
}

export function Label({ label, sx, ...args }) {
  return (
    <Typography sx={{ fontWeight: 500, fontSize: "20px", ...sx }} {...args}>
      {label}
    </Typography>
  );
}

export const RowStyled = ({ children }) => (
  <Stack direction="row" sx={{ borderBottom: 1, padding: "16px", gap: 3, borderColor: "#f0f0f0", ":last-child": { borderBottom: 0 } }}>
    {children}
  </Stack>
);
