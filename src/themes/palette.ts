// material-ui
import { createTheme } from "@mui/material/styles";
// third-party
import { presetPalettes } from "@ant-design/colors";
import { DARK_THEME_CONFIG } from "@/js/Constant";
import ThemeOption from "./theme";
// project import
// ==============================|| DEFAULT THEME - PALETTE  ||============================== //

const Palette = (mode: any, config: any) => {
  const colors = presetPalettes;

  const greyPrimary = [
    "#ffffff",
    "#fafafa",
    "#f5f5f5",
    "#f0f0f0",
    "#d9d9d9",
    "#bfbfbf",
    "#8c8c8c",
    "#595959",
    "#262626",
    "#141414",
    "#000000"
  ];
  const greyAscent = ["#fafafa", "#bfbfbf", "#434343", "#1f1f1f"];
  const greyConstant = ["#fafafb", "#e6ebf1"];

  colors.grey = [...greyPrimary, ...greyAscent, ...greyConstant];

  const paletteColor = ThemeOption(colors, config);

  return createTheme({
    palette: {
      mode,
      common: {
        black: "#000",
        white: "#fff"
      },
      ...paletteColor,
      text: {
        primary: mode === "light" ? paletteColor.grey[700] : DARK_THEME_CONFIG.text.primary,
        secondary: mode === "light" ? paletteColor.grey[500] : DARK_THEME_CONFIG.text.secondary
      },
      action: {
        disabled: mode === "light" ? paletteColor.grey[300] : DARK_THEME_CONFIG.text.disabled
      },
      divider: mode === "light" ? paletteColor.grey[200] : DARK_THEME_CONFIG.divider,
      background: {
        paper: mode === "light" ? paletteColor.grey[0] : DARK_THEME_CONFIG.background.paper,
        default: mode === "light" ? paletteColor.grey.A50 : DARK_THEME_CONFIG.background.default
      }
    }
  });
};

export default Palette;
