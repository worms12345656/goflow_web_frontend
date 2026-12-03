import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Outlet, useLocation, useNavigate, useParams } from "react-router-dom";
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
import OrgDataFactory from "@/js/factory/OrgDataFactory";
import { useTranslation } from "react-i18next";

// ==============================|| MAIN LAYOUT ||============================== //

const OrgLayout = ({ view = "default" }: any) => {
  const { t } = useTranslation();

  const theme = useTheme();
  const matchDownLG = useMediaQuery(theme.breakpoints.down("lg"));
  const dispatch = useDispatch();
  const params = useParams();
  const location = useLocation();

  const navigate = useNavigate();

  const { drawerOpen } = useAppSelector((state) => state.menu);
  const { orgs } = useAppSelector((state) => state.orgs);

  // console.log(orgs);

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

  // const [loading, setLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setDialogMessage("");
  };

  // useEffect(() => {
  //   const factorizeOrgData = async () => {
  //     try {
  //       const eventDataFactory = new OrgDataFactory({
  //         // setLoading: setLoading,
  //         // @ts-ignore
  //         orgId: parseInt(params?.orgId)
  //       });
  //       await eventDataFactory.queryOrgData();
  //     } catch (e) {
  //       setDialogOpen(true);
  //       // @ts-ignore
  //       setDialogMessage(t(e.message));
  //     }
  //   };
  //   // protectedRouter();
  //   factorizeOrgData();
  // }, []);

  return (
    <Box sx={{ display: "flex", width: "100%" }}>
      <Header view={view} open={open} handleDrawerToggle={handleDrawerToggle} />
      <Drawer view={view} open={open} handleDrawerToggle={handleDrawerToggle} />
      <Box component="main" sx={{ display: "flex", width: "100%", flexGrow: 1, p: { xs: 2, sm: 3 }, justifyContent: "center" }}>
        {/* <Toolbar /> */}
        <Breadcrumbs navigation={navigation} title />
        <Box sx={{ mt: 10, width: params.templateId || location.pathname.includes("chat") ? "100%" : "80%" }}>
          <Outlet />
        </Box>
      </Box>
      {/* <BasicBackdrop open={loading} /> */}
      <ErrorDialog open={dialogOpen} onClose={handleCloseDialog} message={dialogMessage} />
      <ThemeConfig />
    </Box>
  );
};

export default OrgLayout;
