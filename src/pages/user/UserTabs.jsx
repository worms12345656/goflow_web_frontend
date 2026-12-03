// material-ui
import { TabPanel } from "@/components/core/TabPanel";
import { Tab, Tabs, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { LockOutlined, UserAddOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router";
import { useTranslation } from "react-i18next";
import ProfileCard from "./ProfileCard";
import ChangePasswordCard from "./ChangePasswordCard";
// ==============================|| SAMPLE PAGE ||============================== //
// tab panel wrapper

const UserTabs = ({ defaultTab = 0 }) => {
  const { t } = useTranslation();

  const [tabValue, setTabValue] = useState(defaultTab);
  const navigate = useNavigate();

  const handleChangeTab = (event, newValue) => {
    setTabValue(newValue);
    const mapTabToUrl = ["/user/profile", "/user/security"];
    navigate(mapTabToUrl[newValue]);
  };

  useEffect(() => {
    setTabValue(defaultTab);
  }, [defaultTab]);

  return (
    <>
      <Typography variant="h3" sx={{ mb: 3 }}>
        {tabValue === 0 ? t("Personal Profile") : tabValue === 1 ? t("Security Setting") : t("Your Payment & Package")}
      </Typography>
    
      <Tabs value={tabValue} onChange={handleChangeTab} aria-label="basic tabs example">
        <Tab label={t("Personal Profile")} icon={<UserAddOutlined />} iconPosition="start" />
        <Tab label={t("Security Setting")} icon={<LockOutlined />} iconPosition="start" />
      </Tabs>
      <TabPanel value={tabValue} index={0}>
        <ProfileCard/>
      </TabPanel>
      <TabPanel value={tabValue} index={1}>
        <ChangePasswordCard/>
      </TabPanel>
    </>
  );
};

export default UserTabs;
