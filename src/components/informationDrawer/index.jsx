import * as React from "react";
import PropTypes from "prop-types";
import Avatar from "@mui/material/Avatar";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import DialogTitle from "@mui/material/DialogTitle";
import Dialog from "@mui/material/Dialog";
import PersonIcon from "@mui/icons-material/Person";
import AddIcon from "@mui/icons-material/Add";
import { blue } from "@mui/material/colors";
import { Button, MenuItem, Select, Stack, TextField, Typography, Grid, Card, Pagination, Box, Drawer } from "@mui/material";

export default function InformationDrawer({ open, onClose, children }) {
  return (
    <Drawer anchor={"right"} open={open} onClose={onClose}>
      {children}
    </Drawer>
  );
}
