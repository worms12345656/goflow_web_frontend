import * as React from "react";
import Slider from "@mui/material/Slider";
import { TextField } from "@mui/material";
import { alpha, styled } from "@mui/material/styles";

const StyledTextFieldOptions = styled(TextField)(({ theme }) => ({
  "& .MuiFormLabel-root": {
    overflow: "visible",
    // "&:hover, &.Mui-focusVisible": {
    //   boxShadow: `0px 0px 0px 8px ${alpha(theme.palette.success.main, 0.16)}`
    // },
    "&.Mui-active": {
      boxShadow: `0px 0px 0px 14px ${alpha(theme.palette.success.main, 0.16)}`
    }
  }
}));

export default function BasicTextField(args) {
  return <StyledTextFieldOptions variant="outlined" {...args} />;
}
