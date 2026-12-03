import { useState } from "react";
// material-ui
import BasicDateTimePicker from "@/components/BasicTimeDatePicker";

import TablePaginationActions from "@/components/TablePaginationActions";
import { useTableAction } from "@/utils/pagination";
import { Button, MenuItem, Select, Stack, TextField, Typography } from "@mui/material";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableFooter from "@mui/material/TableFooter";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import { styled, useTheme } from "@mui/material/styles";
import { useTranslation } from "react-i18next";
import ZCCReport from "./report";
// project import
// assets

// avatar style
const avatarSX = {
  width: 36,
  height: 36,
  fontSize: "1rem"
};

// action style
const actionSX = {
  mt: 0.75,
  ml: 1,
  top: "auto",
  right: "auto",
  alignSelf: "flex-start",
  transform: "none"
};

// sales report status
const status = [
  {
    value: "today",
    label: "Today"
  },
  {
    value: "month",
    label: "This Month"
  },
  {
    value: "year",
    label: "This Year"
  }
];

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.common,
    border: "none"
  },
  // hide last border
  "&:last-child td, &:last-child th": {
    border: 0
  }
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`& .${tableCellClasses.root}`]: {
    borderBottom: "none"
  },
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common,
    color: theme.palette.common,
    border: "none"
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
    border: "none"
  }
}));

const rows = [
  {
    phone: "0966602000",
    oaName: "ETelecom",
    reason: "Tư vấn sản phẩm/dịch vụ",
    sender: "Âu Dương Đạt",
    customerResponse: "Chờ phản hồi",
    status: "Thành công",
    createdDate: "21/08/2023 14:43:52",
    expiryDate: "-"
  },
  {
    phone: "0393468984",
    oaName: "ETelecom",
    reason: "Tư vấn sản phẩm/dịch vụ",
    sender: "Âu Dương Đạt",
    customerResponse: "Chờ phản hồi",
    status: "Thành công",
    createdDate: "21/08/2023 11:01:41",
    expiryDate: "-"
  },
  {
    phone: "0393468984",
    oaName: "ETelecom",
    reason: "Tư vấn sản phẩm/dịch vụ",
    sender: "Âu Dương Đạt",
    customerResponse: "-",
    status: "Thất bại",
    createdDate: "21/08/2023 10:59:26",
    expiryDate: "-"
  },
  {
    phone: "094630091",
    oaName: "ETelecom",
    reason: "Tư vấn sản phẩm/dịch vụ",
    sender: "Âu Dương Đạt",
    customerResponse: "Từ chối",
    status: "Thành công",
    createdDate: "21/08/2023 09:52:55",
    expiryDate: "-"
  },
  {
    phone: "0393468984",
    oaName: "VinaCIS Connect",
    reason: "Tư vấn sản phẩm/dịch vụ",
    sender: "Âu Dương Đạt",
    customerResponse: "Từ chối",
    status: "Thành công",
    createdDate: "19/08/2023 14:18:20",
    expiryDate: "-"
  },
  {
    phone: "0333453030",
    oaName: "VinaCIS Connect",
    reason: "Tư vấn sản phẩm/dịch vụ",
    sender: "Nguyễn Trường An",
    customerResponse: "-",
    status: "Thất bại",
    createdDate: "19/08/2023 13:02:50",
    expiryDate: "-"
  },
  {
    phone: "0333453030",
    oaName: "VinaCIS Connect",
    reason: "Tư vấn sản phẩm/dịch vụ",
    sender: "Nguyễn Trường An",
    customerResponse: "Chờ phản hồi",
    status: "Thành công",
    createdDate: "19/08/2023 13:02:06",
    expiryDate: "-"
  }
];

// ==============================|| DASHBOARD - DEFAULT ||============================== //

const ZCC = () => {
  const { t } = useTranslation();
  const [view, setView] = useState("list");
  const [state, setState] = useState("state");
  const [direction, setDirection] = useState("direction");
  const [filter, setFilter] = useState("filter");
  const [allRecord, setAllRecord] = useState(true);
  const theme = useTheme();
  const { handleChangePage, handleChangeRowsPerPage, visibleRows, page, rowsPerPage } = useTableAction(rows);

  return (
    <>
      <Typography variant="h2" sx={{ paddingBottom: 3 }}>
        Zalo Cloud
      </Typography>
      <Stack direction={"row"} sx={{ justifyContent: "space-between", marginBottom: 2 }}>
        <Stack direction={"row"}>
          <SelectedText
            text={"Báo cáo"}
            selected={view === "report"}
            sx={{ marginRight: 2 }}
            onClick={() => setView("report")}
          ></SelectedText>
          <SelectedText
            text={"Danh sách gửi tin"}
            sx={{ marginRight: 2 }}
            selected={view === "list"}
            onClick={() => setView("list")}
          ></SelectedText>
          <SelectedText text={"Import"} selected={view === "import"} onClick={() => setView("import")}></SelectedText>
        </Stack>
        {view === "list" && (
          <Stack direction={"row"} gap={2}>
            <Button variant="contained">Gửi yêu cầu gọi</Button>
            <Button variant="outlined">Xuất Excel</Button>
          </Stack>
        )}
      </Stack>
      {view === "list" && (
        <>
          <Stack direction={"row"} sx={{ justifyContent: "space-between" }}>
            <Stack direction={"row"} columnGap={1}>
              <BasicDateTimePicker label="Departure - Return" />
              <Select value={state} sx={{ marginBottom: 2, border: "none" }} onChange={(e) => setValue(e.target.value)}>
                <MenuItem value={"state"} disabled>
                  Tất cả
                </MenuItem>
                <MenuItem value={"week"}>Trong tuần</MenuItem>
              </Select>
              <TextField id="outlined-basic" label="Số điện thoại" variant="outlined" placeholder="Số điện thoại" />
              <Select value={state} sx={{ marginBottom: 2, border: "none" }} onChange={(e) => setValue(e.target.value)}>
                <MenuItem value={"state"} disabled>
                  Tất cả
                </MenuItem>
                <MenuItem value={"week"}>Trong tuần</MenuItem>
              </Select>
              <Select value={direction} sx={{ marginBottom: 2, border: "none" }} onChange={(e) => setValue(e.target.value)}>
                <MenuItem value={"direction"} disabled>
                  Người gửi
                </MenuItem>
                <MenuItem value={"today"}>Hôm nay</MenuItem>
              </Select>
            </Stack>
            <Select value={filter} sx={{ marginBottom: 2, border: "none" }} onChange={(e) => setValue(e.target.value)}>
              <MenuItem value={"filter"} disabled>
                Chọn bộ lọc
              </MenuItem>
              <MenuItem value={"today"}>Hôm nay</MenuItem>
            </Select>
          </Stack>
          <TableContainer component={Paper} elevation={0}>
            <Table sx={{ border: "none" }} aria-label="customized table">
              <TableHead sx={{ border: "none" }}>
                <TableRow sx={{ border: "none" }}>
                  <StyledTableCell>Số Điện Thoại</StyledTableCell>
                  <StyledTableCell>Tên OA</StyledTableCell>
                  <StyledTableCell>Lý Do</StyledTableCell>
                  <StyledTableCell>Người Gửi</StyledTableCell>
                  <StyledTableCell>Phản Hồi Khách Hàng</StyledTableCell>
                  <StyledTableCell>Trạng Thái</StyledTableCell>
                  <StyledTableCell>Ngày Tạo</StyledTableCell>
                  <StyledTableCell>Ngày Hết Hạn</StyledTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {visibleRows.map((row) => (
                  <StyledTableRow key={`invitation_${row.id}`}>
                    <StyledTableCell>{row.phone}</StyledTableCell>
                    <StyledTableCell>{row.oaName}</StyledTableCell>
                    <StyledTableCell>{row.reason}</StyledTableCell>
                    <StyledTableCell>{row.sender}</StyledTableCell>
                    <StyledTableCell>{row.customerResponse}</StyledTableCell>
                    <StyledTableCell>{row.status}</StyledTableCell>
                    <StyledTableCell>{row.createdDate}</StyledTableCell>
                    <StyledTableCell>{row.expiryDate}</StyledTableCell>
                  </StyledTableRow>
                ))}
              </TableBody>
              <TableFooter sx={{ border: "none" }}>
                <TableRow>
                  <TablePagination
                    rowsPerPageOptions={[5, 10, 25, { label: "All", value: -1 }]}
                    colSpan={8}
                    count={rows.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    slotProps={{
                      select: {
                        inputProps: {
                          "aria-label": "rows per page"
                        },
                        native: true
                      }
                    }}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                    ActionsComponent={TablePaginationActions}
                  />
                </TableRow>
              </TableFooter>
            </Table>
          </TableContainer>
        </>
      )}
      {view === "report" && <ZCCReport />}
    </>
  );
};

export default ZCC;
