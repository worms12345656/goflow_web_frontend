import { useState } from "react";

export const useDrawer = () => {
  const [open, setOpen] = useState(false);
  console.log("open", open);

  const onClose = (event) => {
    if (event.type === "keydown" && (event.key === "Tab" || event.key === "Shift")) {
      return;
    }

    setOpen(false);
  };

  const onOpen = (event) => {
    if (event.type === "keydown" && (event.key === "Tab" || event.key === "Shift")) {
      return;
    }

    setOpen(true);
  };

  return {
    open,
    onClose,
    onOpen
  };
};
