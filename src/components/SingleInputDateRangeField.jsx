import { SingleInputDateRangeField } from "@mui/x-date-pickers-pro/SingleInputDateRangeField";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";

export default function BasicSingleInputDateRangeField({ label }) {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DemoContainer components={["MultiInputDateRangeField", "SingleInputDateRangeField"]}>
        <SingleInputDateRangeField label={label} />
      </DemoContainer>
    </LocalizationProvider>
  );
}
