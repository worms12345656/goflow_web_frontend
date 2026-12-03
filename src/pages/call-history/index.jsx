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
    id: 1,
    name: "Công ty ABC",
    description: "Phát triển, thịnh vượng, đồng hành",
    category: "nội thất",
    status: "active",
    data: {},
    createdAt: "2024-12-10T00:34:55.152Z",
    updatedAt: "2024-12-10T00:34:55.152Z"
  }
  // Add more rows as needed
];

// ==============================|| DASHBOARD - DEFAULT ||============================== //

const CallHistory = () => {
  const { t } = useTranslation();
  const [state, setState] = useState("state");
  const [direction, setDirection] = useState("direction");
  const [filter, setFilter] = useState("filter");
  const [allRecord, setAllRecord] = useState(true);
  const theme = useTheme();
  const { handleChangePage, handleChangeRowsPerPage, visibleRows, page, rowsPerPage } = useTableAction(rows);

  return (
    <>
      <Typography variant="h2" sx={{ paddingBottom: 3 }}>
        {t("Call History")}
      </Typography>
      <Stack direction={"row"} sx={{ justifyContent: "space-between", marginBottom: 2 }}>
        <Stack direction={"row"}>
          <SelectedText
            text={"Lịch sử chung"}
            selected={allRecord}
            sx={{ marginRight: 2 }}
            onClick={() => setAllRecord(true)}
          ></SelectedText>
          <SelectedText text={"Lịch sử cá nhân"} selected={!allRecord} onClick={() => setAllRecord(false)}></SelectedText>
        </Stack>
        <Button variant="outlined">Xuất Excel</Button>
      </Stack>
      <Stack direction={"row"} sx={{ justifyContent: "space-between" }}>
        <Stack direction={"row"} columnGap={1}>
          <BasicDateTimePicker label="Từ ngày" handleChange={() => {}} />
          <BasicDateTimePicker label="Đến ngày" />
          <TextField id="outlined-basic" label="Số điện thoại" variant="outlined" placeholder="Số điện thoại" />
          <Select value={state} sx={{ marginBottom: 2, border: "none" }} onChange={(e) => setValue(e.target.value)}>
            <MenuItem value={"state"} disabled>
              Trạng Thái
            </MenuItem>
            <MenuItem value={"week"}>Trong tuần</MenuItem>
          </Select>
          <Select value={direction} sx={{ marginBottom: 2, border: "none" }} onChange={(e) => setValue(e.target.value)}>
            <MenuItem value={"direction"} disabled>
              Hướng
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
              <StyledTableCell>Trạng thái</StyledTableCell>
              <StyledTableCell>Hướng</StyledTableCell>
              <StyledTableCell>Hotline</StyledTableCell>
              <StyledTableCell>Gọi từ</StyledTableCell>
              <StyledTableCell>Gọi đến</StyledTableCell>
              <StyledTableCell>Thời lượng</StyledTableCell>
              <StyledTableCell>Phòng ban</StyledTableCell>
              <StyledTableCell>File ghi âm</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {visibleRows.map((row) => (
              <StyledTableRow key={`invitation_${row.id}`}>
                <StyledTableCell>{row.status}</StyledTableCell>
                <StyledTableCell>{row.direction}</StyledTableCell>
                <StyledTableCell>{row.hotline}</StyledTableCell>
                <StyledTableCell>{row.from}</StyledTableCell>
                <StyledTableCell>{row.to}</StyledTableCell>
                <StyledTableCell>{row.duration}</StyledTableCell>
                <StyledTableCell>{row.department}</StyledTableCell>
                <StyledTableCell>
                  <Button size="small">{row.recording}</Button>
                </StyledTableCell>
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
  );
};

export default CallHistory;
