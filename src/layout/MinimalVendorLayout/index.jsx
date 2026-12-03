import { Outlet } from "react-router-dom";
import React, { useEffect } from "react";
import { Box } from "@mui/material";
import { useDispatch } from "react-redux";
import { setVendorView } from "../../store/reducers/vendor";

// ==============================|| MINIMAL LAYOUT ||============================== //

const MinimalVendorLayout = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const setScalePreview = () => {
      dispatch(setVendorView({ isPublic: true }));
    };

    setScalePreview();
  }, []);

  return (
    <>
      <Box sx={{ marginTop: "40px" }}>
        <Outlet />
      </Box>
    </>
  );
};

export default MinimalVendorLayout;
