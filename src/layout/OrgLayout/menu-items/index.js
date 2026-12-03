// project import
import chatItems from "./Chat";
import customerItems from "./Customer";
import dashboardItems from "./Dashboard";
import manageItems from "./Manage";
import saleItems from "./Sale";
import znsItems from "./Zns";


const menuItems = (orgId) => ({
  items: [manageItems(orgId), znsItems(orgId), dashboardItems(orgId), customerItems(orgId), chatItems(orgId), saleItems(orgId)]
});

export default menuItems;
