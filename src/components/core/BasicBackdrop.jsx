import React from "react";
import CircularProgress from "@mui/material/CircularProgress";
import Backdrop from "@mui/material/Backdrop";
import { useTheme } from "@mui/material/styles";

const BasicBackdrop = ({ open }) => {
  const theme = useTheme();
  return (
    <Backdrop className="basic-backdrop" sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 2005 }} open={open}>
      <CircularProgress sx={{ color: theme.palette.primary.main }} />
    </Backdrop>
  );
};

export default BasicBackdrop;
