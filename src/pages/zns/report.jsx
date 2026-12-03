import { useState } from "react";
// material-ui
import PaidIcon from "@mui/icons-material/Paid";
import { Card, MenuItem, Select, Stack, Typography } from "@mui/material";
// project import
// assets
import BasicDateTimePicker from "@/components/BasicTimeDatePicker";
import ColumnChart, { defaultOptions } from "@/components/chart/column";
import { useTheme } from "@emotion/react";

const totalOptions = {
  ...defaultOptions,
  colors: ["#E33226", "#91DE8B"],
  xAxis: {
    categories: ["02-08", "03-08", "04-08", "05-08", "06-08", "07-08", "08-08"]
  },
  yAxis: {
    min: 0,
    title: {
      text: "Số tin gửi"
    },
    stackLabels: {
      enabled: true
    }
  },
  series: [
    {
      name: "Thất bại",
      data: [0, 0, 2, 8, 0, 0, 0]
    },
    {
      name: "Thành công",
      data: [0, 1, 1, 3, 0, 0, 1]
    }
  ]
};

const StaticCard = ({ label, number, color }) => (
  <Card sx={{ padding: "16px", width: "20%" }}>
    <Stack direction={"row"} sx={{ alignItems: "center", paddingBottom: "16px" }} gap={1}>
      <Typography component={"div"} sx={{ backgroundColor: color, padding: "10px", paddingBottom: "5px", borderRadius: "10px" }}>
        <PaidIcon sx={{ width: "20px", height: "20px", color: "white" }} />
      </Typography>
      <Typography component={"div"} sx={{ fontWeight: "500", fontSize: "18px" }}>
        {label}
      </Typography>
    </Stack>
    <Typography component={"div"} sx={{ fontWeight: "700", fontSize: "30px" }}>
      {number}
    </Typography>
  </Card>
);

// ==============================|| DASHBOARD - DEFAULT ||============================== //

const ZCCReport = () => {
  const [value, setValue] = useState("value");
  const [slot, setSlot] = useState("week");
  const theme = useTheme();

  return (
    <>
      <Stack direction={"row"} columnGap={1}>
        <Select value={value} sx={{ marginBottom: 2, border: "none" }} onChange={(e) => setValue(e.target.value)}>
          <MenuItem value={"value"} disabled>
            Tất cả
          </MenuItem>
          <MenuItem value={"week"}>Trong tuần</MenuItem>
        </Select>
        <BasicDateTimePicker label="Từ ngày - Đến ngày" />
      </Stack>
      <Stack direction={"row"} columnGap={1} justifyContent={"space-between"} sx={{ paddingBottom: 2 }}>
        <StaticCard label={"Tổng số tin gửi"} number={15} color={"#40A236"}></StaticCard>
        <StaticCard label={"Tin gửi tính phí"} number={15} color={"#51DAC5"}></StaticCard>
        <StaticCard label={"Tin gửi không tính phí"} number={15} color={"#3C8CFF"}></StaticCard>
        <StaticCard label={"Tin gửi thành công"} number={15} color={"#52B649"}></StaticCard>
        <StaticCard label={"Tin gửi thất bại"} number={15} color={"#D41211"}></StaticCard>
      </Stack>
      <Card sx={{ padding: 2 }}>
        <Typography variant="h5" sx={{ color: theme.palette.primary["dark"] }}>
          Sản lượng gửi tin
        </Typography>
        <ColumnChart></ColumnChart>
      </Card>
      <Card sx={{ padding: 2 }}>
        <Typography variant="h5" sx={{ color: theme.palette.primary["dark"] }}>
          Kết quả gửi tin
        </Typography>
        <ColumnChart options={totalOptions}></ColumnChart>
      </Card>
    </>
    // <Grid container rowSpacing={4.5} columnSpacing={2.75}>
    //   {/* row 1 */}
    //   <Grid item xs={12} sx={{ mb: -2.25 }}>

    //   </Grid>
    //   <Grid item xs={12} sx={{ mb: -2.25 }}>
    //     <Stack direction={"row"} columnGap={1} justifyContent={"space-between"}>
    //       <StaticCard label={"Tổng số tin gửi"} number={15} color={"#40A236"}></StaticCard>
    //       <StaticCard label={"Tin gửi tính phí"} number={15} color={"#51DAC5"}></StaticCard>
    //       <StaticCard label={"Tin gửi không tính phí"} number={15} color={"#3C8CFF"}></StaticCard>
    //       <StaticCard label={"Tin gửi thành công"} number={15} color={"#52B649"}></StaticCard>
    //       <StaticCard label={"Tin gửi thất bại"} number={15} color={"#D41211"}></StaticCard>
    //     </Stack>
    //   </Grid>

    //   {/* row 2 */}
    //   <Grid item xs={12} md={7} lg={8}>
    //     <MainCard content={false} sx={{ mt: 1.5 }}>
    //       <Box sx={{ pt: 1, pr: 2 }}>
    //         <IncomeAreaChart slot={slot} />
    //       </Box>
    //     </MainCard>
    //   </Grid>

    //   {/* row 3 */}
    //   <Grid item xs={12} md={7} lg={8}>
    //     <Grid container alignItems="center" justifyContent="space-between">
    //       <Grid item>
    //         <Typography variant="h5">Recent Orders</Typography>
    //       </Grid>
    //       <Grid item />
    //     </Grid>
    //     <MainCard sx={{ mt: 2 }} content={false}>
    //       <OrdersTable />
    //     </MainCard>
    //   </Grid>
    //   <Grid item xs={12} md={5} lg={4}>
    //     <Grid container alignItems="center" justifyContent="space-between">
    //       <Grid item>
    //         <Typography variant="h5">Analytics Report</Typography>
    //       </Grid>
    //       <Grid item />
    //     </Grid>
    //     <MainCard sx={{ mt: 2 }} content={false}>
    //       <List sx={{ p: 0, "& .MuiListItemButton-root": { py: 2 } }}>
    //         <ListItemButton divider>
    //           <ListItemText primary="Company Finance Growth" />
    //           <Typography variant="h5">+45.14%</Typography>
    //         </ListItemButton>
    //         <ListItemButton divider>
    //           <ListItemText primary="Company Expenses Ratio" />
    //           <Typography variant="h5">0.58%</Typography>
    //         </ListItemButton>
    //         <ListItemButton>
    //           <ListItemText primary="Business Risk Cases" />
    //           <Typography variant="h5">Low</Typography>
    //         </ListItemButton>
    //       </List>
    //       <ReportAreaChart />
    //     </MainCard>
    //   </Grid>

    //   {/* row 4 */}
    //   {/* <Grid item xs={12} md={7} lg={8}>
    //     <Grid container alignItems="center" justifyContent="space-between">
    //       <Grid item>
    //         <Typography variant="h5">Sales Report</Typography>
    //       </Grid>
    //       <Grid item>
    //         <TextField
    //           id="standard-select-currency"
    //           size="small"
    //           select
    //           value={value}
    //           onChange={(e) => setValue(e.target.value)}
    //           sx={{
    //             "& .MuiInputBase-input": { py: 0.5, fontSize: "0.875rem" }
    //           }}
    //         >
    //           {status.map((option) => (
    //             <MenuItem key={option.value} value={option.value}>
    //               {option.label}
    //             </MenuItem>
    //           ))}
    //         </TextField>
    //       </Grid>
    //     </Grid>
    //     <MainCard sx={{ mt: 1.75 }}>
    //       <Stack spacing={1.5} sx={{ mb: -12 }}>
    //         <Typography variant="h6" color="secondary">
    //           Net Profit
    //         </Typography>
    //         <Typography variant="h4">$1560</Typography>
    //       </Stack>
    //       <SalesColumnChart />
    //     </MainCard>
    //   </Grid>
    //   <Grid item xs={12} md={5} lg={4}>
    //     <Grid container alignItems="center" justifyContent="space-between">
    //       <Grid item>
    //         <Typography variant="h5">Transaction History</Typography>
    //       </Grid>
    //       <Grid item />
    //     </Grid>
    //     <MainCard sx={{ mt: 2 }} content={false}>
    //       <List
    //         component="nav"
    //         sx={{
    //           px: 0,
    //           py: 0,
    //           "& .MuiListItemButton-root": {
    //             py: 1.5,
    //             "& .MuiAvatar-root": avatarSX,
    //             "& .MuiListItemSecondaryAction-root": {
    //               ...actionSX,
    //               position: "relative"
    //             }
    //           }
    //         }}
    //       >
    //         <ListItemButton divider>
    //           <ListItemAvatar>
    //             <Avatar
    //               sx={{
    //                 color: "success.main",
    //                 bgcolor: "success.lighter"
    //               }}
    //             >
    //               <GiftOutlined />
    //             </Avatar>
    //           </ListItemAvatar>
    //           <ListItemText primary={<Typography variant="subtitle1">Order #002434</Typography>} secondary="Today, 2:00 AM" />
    //           <ListItemSecondaryAction>
    //             <Stack alignItems="flex-end">
    //               <Typography variant="subtitle1" noWrap>
    //                 + $1,430
    //               </Typography>
    //               <Typography variant="h6" color="secondary" noWrap>
    //                 78%
    //               </Typography>
    //             </Stack>
    //           </ListItemSecondaryAction>
    //         </ListItemButton>
    //         <ListItemButton divider>
    //           <ListItemAvatar>
    //             <Avatar
    //               sx={{
    //                 color: "primary.main",
    //                 bgcolor: "primary.lighter"
    //               }}
    //             >
    //               <MessageOutlined />
    //             </Avatar>
    //           </ListItemAvatar>
    //           <ListItemText primary={<Typography variant="subtitle1">Order #984947</Typography>} secondary="5 August, 1:45 PM" />
    //           <ListItemSecondaryAction>
    //             <Stack alignItems="flex-end">
    //               <Typography variant="subtitle1" noWrap>
    //                 + $302
    //               </Typography>
    //               <Typography variant="h6" color="secondary" noWrap>
    //                 8%
    //               </Typography>
    //             </Stack>
    //           </ListItemSecondaryAction>
    //         </ListItemButton>
    //         <ListItemButton>
    //           <ListItemAvatar>
    //             <Avatar
    //               sx={{
    //                 color: "error.main",
    //                 bgcolor: "error.lighter"
    //               }}
    //             >
    //               <SettingOutlined />
    //             </Avatar>
    //           </ListItemAvatar>
    //           <ListItemText primary={<Typography variant="subtitle1">Order #988784</Typography>} secondary="7 hours ago" />
    //           <ListItemSecondaryAction>
    //             <Stack alignItems="flex-end">
    //               <Typography variant="subtitle1" noWrap>
    //                 + $682
    //               </Typography>
    //               <Typography variant="h6" color="secondary" noWrap>
    //                 16%
    //               </Typography>
    //             </Stack>
    //           </ListItemSecondaryAction>
    //         </ListItemButton>
    //       </List>
    //     </MainCard>
    //     <MainCard sx={{ mt: 2 }}>
    //       <Stack spacing={3}>
    //         <Grid container justifyContent="space-between" alignItems="center">
    //           <Grid item>
    //             <Stack>
    //               <Typography variant="h5" noWrap>
    //                 Help & Support Chat
    //               </Typography>
    //               <Typography variant="caption" color="secondary" noWrap>
    //                 Typical replay within 5 min
    //               </Typography>
    //             </Stack>
    //           </Grid>
    //           <Grid item>
    //             <AvatarGroup sx={{ "& .MuiAvatar-root": { width: 32, height: 32 } }}>
    //               <Avatar alt="Remy Sharp" src={avatar1} />
    //               <Avatar alt="Travis Howard" src={avatar2} />
    //               <Avatar alt="Cindy Baker" src={avatar3} />
    //               <Avatar alt="Agnes Walker" src={avatar4} />
    //             </AvatarGroup>
    //           </Grid>
    //         </Grid>
    //         <Button size="small" variant="contained" sx={{ textTransform: "capitalize" }}>
    //           Need Help?
    //         </Button>
    //       </Stack>
    //     </MainCard>
    //   </Grid> */}
    // </Grid>
  );
};

export default ZCCReport;
