// material-ui
import { TabPanel } from "@/components/core/TabPanel";
import { Tab, Tabs, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { LockOutlined, UserAddOutlined, ShoppingCartOutlined, ProductOutlined} from "@ant-design/icons";
import { useNavigate, useParams } from "react-router";
import { useTranslation } from "react-i18next";
import OrgPageHeader from "@/components/cards/OrgPageHeader";
import Product from "./product";
import Order from "./order";
import ShoppingCartCheckoutIcon from '@mui/icons-material/ShoppingCartCheckout';

// ==============================|| SAMPLE PAGE ||============================== //
// tab panel wrapper

const Sales = ({ defaultTab = 0 }) => {
  const { t } = useTranslation();

  const [tabValue, setTabValue] = useState(defaultTab);
  const navigate = useNavigate();

  const params = useParams();

  const handleChangeTab = (event, newValue) => {
    setTabValue(newValue);
    // const mapTabToUrl = [`/orgs/${params.orgId}/setting/organization`, `/orgs/${params.orgId}/setting/oa`];
    // navigate(mapTabToUrl[newValue]);
  };

  useEffect(() => {
    setTabValue(defaultTab);
  }, [defaultTab]);

  return (
    <>
      {/* <Typography variant="h3" sx={{ mb: 3 }}>
        {tabValue === 0 ? t("Organization Information") : t("OA Information")}
      </Typography> */}
      <OrgPageHeader title={t("Sale Management")} subTitle={t("Manage your sale product, support and order")} />
      <Tabs value={tabValue} onChange={handleChangeTab} aria-label="basic tabs example" sx={{ paddingBottom: 2 }}>
        <Tab label={t("Products")} icon={<ProductOutlined />} iconPosition="start" />
        <Tab label={t("Orders")} icon={<ShoppingCartOutlined />} iconPosition="start" />
      </Tabs>
      <TabPanel value={tabValue} index={0} sx={{ paddingleft: 0 }}>
          <Product/>
      </TabPanel>
      <TabPanel value={tabValue} index={1}>
          <Order/>
      </TabPanel>
    </>
  );
};

export default Sales;
