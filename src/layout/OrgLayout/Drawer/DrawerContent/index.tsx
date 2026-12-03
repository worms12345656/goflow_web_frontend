// project import
import SimpleBar from "@/components/third-party/SimpleBar";
import DrawerFooter from "./DrawerFooter";
import Navigation from "./Navigation";

// ==============================|| DRAWER CONTENT ||============================== //

const DrawerContent = ({ view }: any) => (
  <SimpleBar
    sx={{
      "& .simplebar-content": {
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "calc(100vh - 80px)"
      }
    }}
  >
    <Navigation view={view} />

    {/* <DrawerFooter /> */}
  </SimpleBar>
);

export default DrawerContent;
