import * as React from "react";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { useState } from "react";

const BasicDatePicker = ({ value, onChange }) => {
  const [openCalendar, setOpenCalendar] = useState(false);

  const handleInputClick = () => {
    setOpenCalendar(true);
  };

  const handleCalendarClose = () => {
    setOpenCalendar(false);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DemoContainer sx={{ pt: 0, width: "100%", borderColor: "secondary" }} components={["DatePicker"]}>
        {value ? (
          <DatePicker
            sx={{ pt: 0, width: "100%", borderColor: "secondary" }}
            value={value}
            onChange={onChange}
            open={openCalendar}
            onOpen={handleInputClick}
            onClose={handleCalendarClose}
            format="DD-MM-YYYY"
          />
        ) : (
          <DatePicker
            sx={{ pt: 0, width: "100%", borderColor: "secondary" }}
            onChange={onChange}
            open={openCalendar}
            onOpen={handleInputClick}
            onClose={handleCalendarClose}
            format="DD-MM-YYYY"
          />
        )}
      </DemoContainer>
    </LocalizationProvider>
  );
};

export default BasicDatePicker;
