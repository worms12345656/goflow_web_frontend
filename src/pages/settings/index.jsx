// material-ui
import { TabPanel } from "@/components/core/TabPanel";
import { Tab, Tabs, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { LockOutlined, UserAddOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import { useNavigate, useParams } from "react-router";
import { useTranslation } from "react-i18next";
import SettingOrganization from "./orgnization";
import SettingOA from "./oa";
// ==============================|| SAMPLE PAGE ||============================== //
// tab panel wrapper

const SettingTabs = ({ defaultTab = 0 }) => {
  const { t } = useTranslation();

  const [tabValue, setTabValue] = useState(defaultTab);
  const navigate = useNavigate();

  const params = useParams();

  const handleChangeTab = (event, newValue) => {
    setTabValue(newValue);
    const mapTabToUrl = [`/orgs/${params.orgId}/setting/organization`, `/orgs/${params.orgId}/setting/oa`];
    navigate(mapTabToUrl[newValue]);
  };

  useEffect(() => {
    setTabValue(defaultTab);
  }, [defaultTab]);

  return (
    <>
      <Typography variant="h3" sx={{ mb: 3 }}>
        {tabValue === 0 ? t("Organization Information") : t("OA Information")}
      </Typography>

      <Tabs value={tabValue} onChange={handleChangeTab} aria-label="basic tabs example" sx={{ paddingBottom: 2 }}>
        <Tab label={t("Organization")} icon={<UserAddOutlined />} iconPosition="start" />
        <Tab label={"OA"} icon={<LockOutlined />} iconPosition="start" />
      </Tabs>
      <TabPanel value={tabValue} index={0} sx={{ paddingleft: 0 }}>
        <SettingOrganization></SettingOrganization>
      </TabPanel>
      <TabPanel value={tabValue} index={1}>
        <SettingOA />
      </TabPanel>
    </>
  );
};

export default SettingTabs;
