// src/components/Sidebar.tsx
import React, { useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Chip,
  Divider,
  IconButton,
  List,
  ListItem,
  ListItemText,
  OutlinedInput,
  Stack,
  Typography,
  useTheme
} from "@mui/material";
import { useTranslation } from "react-i18next";
import BasicTextField from "@/components/BasicTextField";
import { Cancel, Search } from "@mui/icons-material";
import { Controller, useForm } from "react-hook-form";
import ChipInput from "@/components/BasicChipInput";

const Sidebar = ({ oaCustomers, onChangeCustomer, customer }) => {
  const users = ["John Doe", "Alice Smith", "Bob Johnson"];

  const { register, watch, reset } = useForm({
    defaultValues: {
      nameFilter: "",
      tagFilter: ""
    }
  });
  const [openSearch, setOpenSearch] = useState(false);

  const { t } = useTranslation();
  const theme = useTheme();

  return (
    <Box
      sx={{
        minWidth: 250,
        position: "relative",
        borderRight: "1px solid #ddd"
      }}
    >
      <Stack direction={"row"} justifyContent={"space-between"} sx={{ p: 2, font: "bold", height: 65 }}>
        <Typography variant="h3">{t("Chat")}</Typography>
        <IconButton onClick={() => setOpenSearch(!openSearch)}>
          <Search sx={{ color: (watch("nameFilter") || watch("tagFilter")) && theme.palette.primary.main }}></Search>
        </IconButton>
      </Stack>
      {openSearch && (
        <Stack
          sx={{
            p: 2,
            position: "absolute",
            top: 16,
            left: 250,
            zIndex: 2,
            backgroundColor: "#fff",
            gap: 1,
            width: 250,
            border: "1px solid #e6ebf1",
            borderRadius: "16px"
          }}
        >
          <Typography sx={{ fontWeight: 700, fontSize: 20 }}>{t("Search")}</Typography>
          <Typography>{t("Customer name")}</Typography>
          <OutlinedInput sx={{ width: "100%", borderRadius: "8px" }} placeholder={t("Customer name")} {...register("nameFilter")} />
          <Typography>{t("Tags")}</Typography>
          <OutlinedInput sx={{ width: "100%", borderRadius: "8px" }} placeholder={t("Tags")} {...register("tagFilter")} />
          <Stack direction={"row"} justifyContent={"space-between"}>
            <Button sx={{ width: "100%" }} onClick={() => setOpenSearch(false)}>
              Cancel
            </Button>
            <Button sx={{ width: "100%" }} onClick={() => reset()}>
              Clear
            </Button>
          </Stack>
        </Stack>
      )}
      <List sx={{ overflow: "auto", height: "calc(100vh - 195px)", "::-webkit-scrollbar": { display: "none" }, p: 1 }}>
        {oaCustomers
          ?.filter((item) => item.displayName.includes(watch("nameFilter")))
          .filter((item) => {
            console.log("item", item.tags);
            if (!watch("tagFilter")) return true;
            return item?.tags.some((item) => item.includes(watch("tagFilter")));
          })
          .map((item, index) => (
            <ListItem
              key={`customer_${item?.id}`}
              sx={{
                ":hover": { backgroundColor: "#f5f5f5" },
                backgroundColor: customer?.id === item?.id && "#ccc",
                borderRadius: "10px"
              }}
              onClick={() => onChangeCustomer(item)}
            >
              <ListItemText>
                <Stack direction={"row"} gap={2} alignItems="center">
                  <Avatar
                    className="user-avatar"
                    src={item ? item.avatar : ""}
                    style={{
                      width: "28px",
                      height: "28px"
                    }}
                    alt="Avatar"
                  ></Avatar>
                  <Stack sx={{ overflow: "hidden" }}>
                    <Typography sx={{ overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis" }}>{item?.displayName}</Typography>
                    {item?.tags.map(
                      (item, index) =>
                        item.trim() && <Chip sx={{ width: "fit-content", height: 25 }} key={`tags_${index}`} label={item}></Chip>
                    )}
                  </Stack>
                  {/* <Box
                    sx={{
                      borderRadius: "99%",
                      backgroundColor: "red",
                      minWidth: 20,
                      height: 20,
                      textAlign: "center",
                      color: "#fff",
                      ml: "auto"
                    }}
                  >
                    1
                  </Box> */}
                </Stack>
              </ListItemText>
            </ListItem>
          ))}
      </List>
    </Box>
  );
};

export default Sidebar;
