// material-ui
import { AppBar, Button, IconButton, Toolbar, Typography, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";
// project import
import AppBarStyled from "./AppBarStyled";
import HeaderContent from "./HeaderContent";
// assets
import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import { useTranslation } from "react-i18next";
// ==============================|| MAIN LAYOUT - HEADER ||============================== //

const Header = ({ open, handleDrawerToggle, view }: any) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const matchDownMD = useMediaQuery(theme.breakpoints.between("md", "lg"));

  const iconBackColor = "grey.100";
  const iconBackColorOpen = "grey.200";

  const handleOpenSearchVendor = () => {
    window.open("/vendors/search?page=1");
  };

  // common header
  const mainHeader = (
    <Toolbar>
      <IconButton
        disableRipple
        aria-label="open drawer"
        onClick={handleDrawerToggle}
        edge="start"
        color="secondary"
        sx={{
          color: "text.primary",
          bgcolor: open ? iconBackColorOpen : iconBackColor,
          ml: { xs: 0, lg: -2 }
        }}
      >
        {!open ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
      </IconButton>
      {view === "event" && (
        <Button
          size="medium"
          variant="contained"
          startIcon={<MenuUnfoldOutlined />}
          sx={{
            width: {
              lg: "300px",
              md: "300px",
              sm: "700px",
              xs: "700px"
            },
            // maxWidth: '700px',
            ml: "10px",
            backgroundColor: "#F0F0F0",
            color: "#000",
            "&:hover": {
              backgroundColor: "#F0F0F0"
            }
          }}
          onClick={handleOpenSearchVendor}
        >
          <Typography
            sx={{
              overflow: "hidden",
              whiteSpace: "nowrap",
              textOverflow: "ellipsis"
            }}
          >
            {t("Vendor Search")}
          </Typography>
        </Button>
      )}

      <HeaderContent />
    </Toolbar>
  );

  // app-bar params
  const appBar = {
    position: "fixed",
    color: "inherit",
    elevation: 0,
    sx: {
      borderBottom: `1px solid ${theme.palette.divider}`
      // boxShadow: theme.customShadows.z1
    }
  };

  return (
    <>
      {!matchDownMD ? (
        <AppBarStyled open={open} {...appBar}>
          {mainHeader}
        </AppBarStyled>
      ) : (
        <AppBar {...(appBar as any)}>{mainHeader}</AppBar>
      )}
    </>
  );
};

export default Header;
