// material-ui
import { Badge, Box, IconButton, Tooltip } from "@mui/material";
// project import
// assets
import { useAppSelector } from "@/store";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";

// sx styles
// const avatarSX = {
//   width: 36,
//   height: 36,
//   fontSize: "1rem",
// };

// const actionSX = {
//   mt: "6px",
//   ml: 1,
//   top: "auto",
//   right: "auto",
//   alignSelf: "flex-start",

//   transform: "none",
// };

// ==============================|| HEADER CONTENT - NOTIFICATION ||============================== //

const VendorPreference = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const themeSettingOpen = useAppSelector((state) => state.themeConfig.isOpen);
  const handleClick = () => {
    navigate("/vendors/my-love-vendors");
  };

  const iconBackColorOpen = "grey.300";
  const iconBackColor = "grey.100";

  const { myLoveVendors } = useAppSelector((state) => state.vendor) || {};

  return (
    <Box sx={{ flexShrink: 0, ml: 0.75, mr: 1 }}>
      <Tooltip title={t("My loved vendors")}>
        <IconButton
          disableRipple
          color="secondary"
          sx={{
            color: "text.primary",
            bgcolor: themeSettingOpen ? iconBackColorOpen : iconBackColor
          }}
          aria-label="open profile"
          aria-haspopup="true"
          onClick={handleClick}
        >
          <Badge badgeContent={myLoveVendors.length} color="primary">
            <FavoriteBorderIcon fontSize="small" />
          </Badge>
        </IconButton>
      </Tooltip>
    </Box>
  );
};

export default VendorPreference;
