import { TextField } from "@mui/material";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { styled, useTheme } from "@mui/material/styles";

export const StyledDateTimePicker = styled(DateTimePicker)(({ theme }) => ({
  overflow: "visible",
  ".MuiFormLabel-root": {
    overflow: "visible"
  }
}));

export default function BasicDateTimePicker({
  label,
  disabled,
  minDate,
  maxDate,
  readOnly,
  onChange,
  onAccept,
  format = "DD-MM-YYYY",
  value,
  ...args
}) {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <StyledDateTimePicker
        {...args}
        minDate={minDate}
        maxDate={maxDate}
        readOnly={readOnly}
        disabled={disabled}
        onAccept={onAccept}
        label={label}
        value={value}
        onChange={onChange}
        renderInput={(params) => <TextField {...params} />}
        format={format}
      />
    </LocalizationProvider>
  );
}
