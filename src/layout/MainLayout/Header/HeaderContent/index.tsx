// material-ui
import { Box, useMediaQuery } from "@mui/material";
// project import
import MobileSection from "./MobileSection";
// import Notification from "./Notification";
import Profile from "./Profile";
import Setting from "./Setting";

// ==============================|| HEADER - CONTENT ||============================== //

const HeaderContent = () => {
  const matchesXs = useMediaQuery((theme: any) => theme.breakpoints.down("md"));

  return (
    <>
      {/*{!matchesXs && <Search/>}*/}
      {<Box sx={{ width: "100%", ml: 1 }} />}

      {/* <VendorPreference /> */}
      {/* <Notification /> */}
      <Setting />

      {!matchesXs && <Profile />}
      {matchesXs && <MobileSection />}
    </>
  );
};

export default HeaderContent;
