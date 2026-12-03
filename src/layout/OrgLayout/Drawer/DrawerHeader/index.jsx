import PropTypes from "prop-types";
// material-ui
import { useTheme } from "@mui/material/styles";
import { Chip, Divider, Stack } from "@mui/material";
// project import
import DrawerHeaderStyled from "./DrawerHeaderStyled";
import Logo from "@/components/Logo";
import React from "react";

// ==============================|| DRAWER HEADER ||============================== //

const DrawerHeader = ({ open }) => {
  const theme = useTheme();

  return (
    <>
      <DrawerHeaderStyled theme={theme} open={open}>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ pl: "20px" }}>
          <Logo />
        </Stack>
      </DrawerHeaderStyled>
      <Divider></Divider>
    </>
  );
};

DrawerHeader.propTypes = {
  open: PropTypes.bool
};

export default DrawerHeader;
