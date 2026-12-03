import { useRef, useState } from "react";
// material-ui
import { useTheme } from "@mui/material/styles";
import {
  Avatar,
  Badge,
  Box,
  ClickAwayListener,
  Divider,
  IconButton,
  List,
  ListItemAvatar,
  ListItemButton,
  ListItemSecondaryAction,
  ListItemText,
  Paper,
  Popper,
  Typography,
  useMediaQuery
} from "@mui/material";
// project import
import MainCard from "@/components/MainCard";
import Transitions from "@/components/extended/Transitions";
// assets
import { SettingOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { openThemeConfigDrawer } from "@/store/reducers/themeConfig";

// sx styles
const avatarSX = {
  width: 36,
  height: 36,
  fontSize: "1rem"
};

const actionSX = {
  mt: "6px",
  ml: 1,
  top: "auto",
  right: "auto",
  alignSelf: "flex-start",

  transform: "none"
};

// ==============================|| HEADER CONTENT - NOTIFICATION ||============================== //

const Setting = () => {
  // const theme = useTheme();
  // const matchesXs = useMediaQuery(theme.breakpoints.down('md'));

  const themeSettingOpen = useSelector((state) => state.themeConfig.isOpen);
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch(openThemeConfigDrawer({ isOpen: !themeSettingOpen }));
  };

  const iconBackColorOpen = "grey.300";
  const iconBackColor = "grey.100";

  return (
    <Box sx={{ flexShrink: 0, ml: 0.75 }}>
      <IconButton
        disableRipple
        color="secondary"
        sx={{
          color: "text.primary",
          bgcolor: themeSettingOpen ? iconBackColorOpen : iconBackColor
        }}
        aria-label="open profile"
        aria-haspopup="true"
        onClick={handleToggle}
      >
        <SettingOutlined />
      </IconButton>
    </Box>
  );
};

export default Setting;
