import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Outlet } from "react-router-dom";
// material-ui
import { Box, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";
// project import
import Breadcrumbs from "@/components/extended/Breadcrumbs";
import Drawer from "./Drawer";
import Header from "./Header";
import navigation from "./menu-items";
// types
import { useAppSelector } from "@/store";
import { openDrawer } from "@/store/reducers/menu";
import BasicBackdrop from "../../components/core/BasicBackdrop";
import ErrorDialog from "../../components/core/ErrorDialog";
import ThemeConfig from "./ThemeConfig";
import { RESPONSE_STATUS_OK } from "@/js/Constant";
import apiClient from "@/js/core/ApiClient";
import { setOrgs } from "@/store/reducers/orgs";

// ==============================|| MAIN LAYOUT ||============================== //

const MainLayout = ({ view = "default" }: any) => {
  const theme = useTheme();
  const matchDownLG = useMediaQuery(theme.breakpoints.down("lg"));
  const dispatch = useDispatch();

  const { drawerOpen } = useAppSelector((state) => state.menu);

  // drawer toggler
  const [open, setOpen] = useState(drawerOpen);
  const handleDrawerToggle = () => {
    setOpen(!open);
    dispatch(openDrawer({ drawerOpen: !open }));
  };

  // set media wise responsive drawer
  useEffect(() => {
    setOpen(!matchDownLG);
    dispatch(openDrawer({ drawerOpen: !matchDownLG }));

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [matchDownLG]);

  useEffect(() => {
    if (open !== drawerOpen) setOpen(drawerOpen);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drawerOpen]);

  const [loading] = useState(false);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setDialogMessage("");
  };

  useEffect(() => {
    const getData = async () => {
      const response = await apiClient.get(`/users/orgs`);
      if (response.code === RESPONSE_STATUS_OK) {
        dispatch(setOrgs(response.data));
      } else {
        // navigate("/500");
      }
    };
    getData();
  }, []);

  return (
    <Box sx={{ display: "flex", width: "100%" }}>
      <Header view={view} open={open} handleDrawerToggle={handleDrawerToggle} />
      <Drawer view={view} open={open} handleDrawerToggle={handleDrawerToggle} />
      <Box component="main" sx={{ width: "100%", flexGrow: 1, p: { xs: 2, sm: 3 } }}>
        {/* <Toolbar /> */}
        <Breadcrumbs navigation={navigation} title />
        <Box sx={{ mt: 10 }}>
          <Outlet />
        </Box>
      </Box>
      <BasicBackdrop open={loading} />
      <ErrorDialog open={dialogOpen} onClose={handleCloseDialog} message={dialogMessage} />
      <ThemeConfig />
    </Box>
  );
};

export default MainLayout;
