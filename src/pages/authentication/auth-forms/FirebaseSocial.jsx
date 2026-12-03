// material-ui
import { useTheme } from "@mui/material/styles";
import { Button, Stack, useMediaQuery } from "@mui/material";
// assets
import Google from "@/assets/images/icons/google.svg";
import Facebook from "@/assets/images/icons/facebook.svg";
import { getBackendDomain } from "@/js/core/Domain";

// ==============================|| FIREBASE - SOCIAL BUTTON ||============================== //

const FirebaseSocial = ({ action_type }) => {
  const theme = useTheme();
  const matchDownSM = useMediaQuery(theme.breakpoints.down("sm"));

  const googleHandler = async () => {
    const backendDomain = getBackendDomain();
    if (action_type === "login") {
      window.location.href = backendDomain + "api/auth/login/google";
    }

    if (action_type === "register") {
      window.location.href = backendDomain + "api/auth/register/google";
    }
  };

  const facebookHandler = async () => {
    // login || singup
  };

  return (
    <Stack
      direction="row"
      spacing={matchDownSM ? 1 : 2}
      justifyContent={matchDownSM ? "space-around" : "space-between"}
      sx={{
        "& .MuiButton-startIcon": {
          mr: matchDownSM ? 0 : 1,
          ml: matchDownSM ? 0 : -0.5
        }
      }}
    >
      <Button
        variant="outlined"
        color="secondary"
        fullWidth={!matchDownSM}
        startIcon={<img src={Google} alt="Google" />}
        onClick={googleHandler}
      >
        {!matchDownSM && "Google"}
      </Button>
      {/*<Button*/}
      {/*	variant="outlined"*/}
      {/*	color="secondary"*/}
      {/*	fullWidth={!matchDownSM}*/}
      {/*	startIcon={<img src={Facebook} alt="Facebook"/>}*/}
      {/*	onClick={facebookHandler}*/}
      {/*>*/}
      {/*	{!matchDownSM && 'Facebook'}*/}
      {/*</Button>*/}
    </Stack>
  );
};

FirebaseSocial.defaultProps = {
  action_type: "login"
};

export default FirebaseSocial;
