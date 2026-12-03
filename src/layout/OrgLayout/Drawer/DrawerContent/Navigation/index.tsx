// material-ui
import { Box, Typography } from "@mui/material";
// project import
import { ROLE_ADMIN } from "@/js/Constant";
import eventLayoutItems from "@/layout/MainLayout/menu-items/event-layout/eventItems";
import menuItems from "@/layout/OrgLayout/menu-items";
import { useAppSelector } from "@/store";
import { Key } from "react";
import { useParams } from "react-router-dom";
import NavGroup from "./NavGroup";
// ==============================|| DRAWER CONTENT - NAVIGATION ||============================== //

const Navigation = ({ view }: any) => {
  const user: any = useAppSelector((state) => state.auth.user);
  const isAdmin = user && user.role === ROLE_ADMIN ? true : false;

  const { eventId, orgId } = useParams();

  // if based on the view, default navigator is the menuItem
  let navigationItems = menuItems(orgId);
  if (view === "event") {
    navigationItems = eventLayoutItems(Number(eventId)) as any;
  }

  // filter system item
  const selectedItems = navigationItems.items.filter((item: { type: string }) => {
    if (item.type === "system") {
      return isAdmin;
    }
    return true;
  });

  const navGroups = selectedItems.map((item: { type: any; id: Key | null | undefined }) => {
    switch (item.type) {
      case "group":
        return <NavGroup key={item.id} item={item} />;
      case "system":
        return <NavGroup key={item.id} item={item} />;
      default:
        return (
          <Typography key={item.id} variant="h6" color="error" align="center">
            Fix - Navigation Group
          </Typography>
        );
    }
  });

  return <Box sx={{ pt: 2 }}>{navGroups}</Box>;
};

export default Navigation;
