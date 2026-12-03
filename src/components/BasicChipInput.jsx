import { useState } from "react";
import { TextField, Chip, Box, OutlinedInput, FormHelperText } from "@mui/material";
import { Controller } from "react-hook-form";

const ChipInput = ({ chips, field, placeholder, readOnly, id, helperText, ...args }) => {
  const [inputValue, setInputValue] = useState("");
  const handleAddChip = (event) => {
    if ((event.key === "Enter" || event.key === ",") && inputValue.trim() !== "") {
      event.preventDefault();
      field.onChange([...chips, inputValue.trim()]);
      setInputValue("");
    }
  };

  const handleDeleteChip = (chipToDelete) => {
    field.onChange(chips.filter((chip, index) => index !== chipToDelete));
  };

  return (
    <Box>
      {!readOnly && (
        <>
          <OutlinedInput
            fullWidth
            id={id || "chip"}
            type="text"
            placeholder={placeholder}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleAddChip}
          />
          <FormHelperText>{helperText}</FormHelperText>
        </>
      )}
      <Box mt={2} display="flex" flexWrap="wrap" gap={1}>
        {chips &&
          chips.length > 0 &&
          chips.map(
            (chip, index) => !!chip && <Chip key={index} label={chip} onDelete={readOnly ? undefined : () => handleDeleteChip(index)} />
          )}
      </Box>
    </Box>
  );
};

export default ChipInput;
