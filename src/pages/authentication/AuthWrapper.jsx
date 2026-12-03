import PropTypes from "prop-types";
// material-ui
import { Box, Grid } from "@mui/material";
// project import
import AuthCard from "./AuthCard";
import Logo from "../../components/Logo";
import AuthBackground from "@/assets/images/auth/AuthBackground";
import React from "react";

// ==============================|| AUTHENTICATION - WRAPPER ||============================== //

const AuthWrapper = ({ children }) => (
  <Box sx={{ minHeight: "100vh" }}>
    <AuthBackground />
    <Grid
      container
      direction="column"
      justifyContent="flex-end"
      sx={{
        minHeight: "100vh"
      }}
    >
      <Grid item xs={12} sx={{ ml: 3, mt: 10, display: "flex", justifyContent: "center" }}>
        <Logo width={300} height={60} />
      </Grid>
      <Grid item xs={12}>
        <Grid
          item
          xs={12}
          container
          justifyContent="center"
          sx={{
            minHeight: { xs: "calc(100vh - 134px)", md: "calc(100vh - 112px)" },
            mt: 3
          }}
        >
          <Grid item>
            <AuthCard>{children}</AuthCard>
          </Grid>
        </Grid>
      </Grid>
      <Grid item xs={12} sx={{ m: 3, mt: 1, display: "block" }}></Grid>
    </Grid>
  </Box>
);

AuthWrapper.propTypes = {
  children: PropTypes.node
};

export default AuthWrapper;
