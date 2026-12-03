import * as React from "react";
import { useState } from "react";
import EmojiPicker from "emoji-picker-react";
import { Typography, Box, Stack } from "@mui/material";

const BasicEmojiPicker = ({ value, onChange }) => {
  const [open, setOpen] = useState(false);

  const handleEmojiClick = (emojiObject, event) => {
    onChange(emojiObject.unified);
    setOpen(false);
  };

  let emojiCharacter;
  try {
    emojiCharacter = String.fromCodePoint(`0x${value}`);
  } catch (error) {
    emojiCharacter = "❓";
  }

  return (
    <Stack>
      <Typography
        variant="h1"
        sx={{
          width: "100%",
          "&:hover": {
            cursor: "pointer"
          }
        }}
        onClick={(e) => {
          setOpen(true);
        }}
      >
        {emojiCharacter}
      </Typography>
      <EmojiPicker
        open={open}
        onEmojiClick={handleEmojiClick}
        style={{
          width: "100%"
        }}
        previewConfig={{
          showPreview: false
        }}
      />
    </Stack>
  );
};

export default BasicEmojiPicker;
