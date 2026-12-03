import { useState } from "react";
import Slider from "@mui/material/Slider";
import { TextField, FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import { alpha, styled } from "@mui/material/styles";
import { useTranslation } from "react-i18next";

const StyledInputLabel = styled(InputLabel)(({ theme }) => ({
  overflow: "visible"
}));

export default function BasicDropDown({ label, value, onChange, items, readOnly, ...args }) {
  const { t } = useTranslation();
  return (
    <FormControl {...args}>
      <StyledInputLabel id="demo-simple-select-label">{t(label)}</StyledInputLabel>
      <Select
        labelId="demo-simple-select-label"
        id="demo-simple-select"
        value={value}
        label={label}
        onChange={onChange}
        readOnly={readOnly}
      >
        {items.map((item) => (
          <MenuItem value={item.value}>{t(item.label)}</MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
