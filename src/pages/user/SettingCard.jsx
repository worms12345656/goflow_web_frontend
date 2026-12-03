// material-ui
import MainCard from "@/components/MainCard";
import ErrorDialog from "@/components/core/ErrorDialog";
import { Grid, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import CircularProgress from "@mui/material/CircularProgress";
import Backdrop from "@mui/material/Backdrop";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import dayjs from "dayjs";
import Switch from "@mui/material/Switch";
// ==============================|| SAMPLE PAGE ||============================== //
// tab panel wrapper

const SettingCard = () => {
  const { user } = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [address, setAddress] = useState("");

  useEffect(() => {
    if (user) {
      setEmail(user.email);
      setName(user.name);
      setPhone(user.phone ? user.phone : "No information");
      setJobTitle(user.jobTitle ? user.jobTitle : "No Information");
      setAddress(user.address ? user.address : "No information");
      setDob(dayjs(user.dob));
    }
  }, [user]);

  const dispatch = useDispatch();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false);

  const handleSubmit = async (event) => {
    // handle submit
  };

  const handleCloseSnackbar = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpenSnackbar(false);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setDialogMessage("");
  };

  const label = { inputProps: { "aria-label": "Switch demo" } };

  return (
    <Grid container spacing={3} sx={{ mt: 1 }}>
      <Grid item xs={12} lg={6}>
        <MainCard border={true} boxShadow sx={{ height: "100%", pl: 2, pr: 2 }} title="Email setting">
          <Typography variant="h5">Setup Email Notification</Typography>

          <Grid container spacing={3} sx={{ mt: 1, pr: 3 }}>
            <Grid item xs={11} lg={11}>
              <Typography variant="h6" color="secondary">
                Email Notification
              </Typography>
            </Grid>
            <Grid item xs={1} lg={1} sx={{ pr: 2 }}>
              <Switch {...label} defaultChecked color="primary" />
            </Grid>
          </Grid>

          <Grid container spacing={3} sx={{ pr: 3 }}>
            <Grid item xs={11} lg={11}>
              <Typography variant="h6" color="secondary">
                Send Copy To Personal Email
              </Typography>
            </Grid>
            <Grid item xs={1} lg={1}>
              <Switch {...label} defaultChecked={false} color="primary" />
            </Grid>
          </Grid>
        </MainCard>
      </Grid>

      <Grid item xs={12} lg={6}>
        <MainCard border={true} boxShadow sx={{ height: "100%", pl: 2, pr: 2 }} title="Noti setting">
          <Typography variant="h5">When to noti ?</Typography>

          <Grid container spacing={3} sx={{ mt: 1, pr: 3 }}>
            <Grid item xs={11} lg={11}>
              <Typography variant="h6" color="secondary">
                Email Notification
              </Typography>
            </Grid>
            <Grid item xs={1} lg={1} sx={{ pr: 2 }}>
              <Switch {...label} defaultChecked color="primary" />
            </Grid>
          </Grid>

          <Grid container spacing={3} sx={{ pr: 3 }}>
            <Grid item xs={11} lg={11}>
              <Typography variant="h6" color="secondary">
                Send Copy To Personal Email
              </Typography>
            </Grid>
            <Grid item xs={1} lg={1}>
              <Switch {...label} defaultChecked={false} color="primary" />
            </Grid>
          </Grid>

          <Grid container spacing={3} sx={{ pr: 3 }}>
            <Grid item xs={11} lg={11}>
              <Typography variant="h6" color="secondary">
                Send Copy To Personal Email
              </Typography>
            </Grid>
            <Grid item xs={1} lg={1}>
              <Switch {...label} defaultChecked={false} color="primary" />
            </Grid>
          </Grid>
        </MainCard>
      </Grid>

      <Backdrop sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }} open={loading}>
        <CircularProgress color="inherit" />
      </Backdrop>
      <ErrorDialog open={dialogOpen} onClose={handleCloseDialog} message={dialogMessage}></ErrorDialog>
      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert severity="success" variant="filled" color="success" sx={{ color: "white" }}>
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Grid>
  );
};

export default SettingCard;
