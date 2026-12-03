import * as React from "react";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useState } from "react";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { useTranslation } from "react-i18next";

const BasicTimePicker = ({ value, onChange }) => {
  const { t } = useTranslation();
  const [openCalendar, setOpenCalendar] = useState(false);

  const handleInputClick = () => {
    setOpenCalendar(true);
  };

  const handleCalendarClose = () => {
    setOpenCalendar(false);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DemoContainer sx={{ pt: 0, width: "100%", borderColor: "secondary" }} components={["TimePicker"]}>
        <TimePicker sx={{ pt: 0, width: "100%", borderColor: "secondary" }} value={value} onChange={onChange} onClick={onChange} />
      </DemoContainer>
    </LocalizationProvider>
  );
};

export default BasicTimePicker;
