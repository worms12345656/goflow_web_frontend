import { useMemo, useState } from "react";
// material-ui
import MainCard from "@/components/MainCard";
import { KeyboardArrowLeft, KeyboardArrowRight } from "@mui/icons-material";
import FirstPageIcon from "@mui/icons-material/FirstPage";
import LastPageIcon from "@mui/icons-material/LastPage";
import { Box, Grid, IconButton, MenuItem, Select, Typography } from "@mui/material";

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

function TablePaginationActions(props) {
  const theme = useTheme();
  console.log(theme);

  const { count, page, rowsPerPage, onPageChange } = props;

  const handleFirstPageButtonClick = (event) => {
    onPageChange(event, 0);
  };

  const handleBackButtonClick = (event) => {
    onPageChange(event, page - 1);
  };

  const handleNextButtonClick = (event) => {
    onPageChange(event, page + 1);
  };

  const handleLastPageButtonClick = (event) => {
    onPageChange(event, Math.max(0, Math.ceil(count / rowsPerPage) - 1));
  };

  return (
    <Box sx={{ flexShrink: 0, ml: 2.5, borderBottom: 0 }}>
      <IconButton onClick={handleFirstPageButtonClick} disabled={page === 0} aria-label="first page">
        {theme.direction === "rtl" ? <LastPageIcon /> : <FirstPageIcon />}
      </IconButton>
      <IconButton onClick={handleBackButtonClick} disabled={page === 0} aria-label="previous page">
        {theme.direction === "rtl" ? <KeyboardArrowRight /> : <KeyboardArrowLeft />}
      </IconButton>
      <IconButton onClick={handleNextButtonClick} disabled={page >= Math.ceil(count / rowsPerPage) - 1} aria-label="next page">
        {theme.direction === "rtl" ? <KeyboardArrowLeft /> : <KeyboardArrowRight />}
      </IconButton>
      <IconButton onClick={handleLastPageButtonClick} disabled={page >= Math.ceil(count / rowsPerPage) - 1} aria-label="last page">
        {theme.direction === "rtl" ? <FirstPageIcon /> : <LastPageIcon />}
      </IconButton>
    </Box>
  );
}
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
    device: "7207 - Phạm Viết Chính",
    totalCall: 25,
    successCall: 7,
    failedCall: 25,
    duration: 79
  },
  {
    id: 2,
    device: "3030 - An Nguyễn",
    totalCall: 3,
    successCall: 2,
    failedCall: 1,
    duration: 0
  }
];

// ==============================|| DASHBOARD - DEFAULT ||============================== //

const DashboardDefault = () => {
  const [value, setValue] = useState("week");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const theme = useTheme();

  // Avoid a layout jump when reaching the last page with empty rows.
  const emptyRows = page > 0 ? Math.max(0, (1 + page) * rowsPerPage - rows.length) : 0;

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const visibleRows = useMemo(() => [...rows].slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage), [page, rowsPerPage]);

  return (
    <>
      <Typography variant="h2" sx={{ paddingBottom: 3 }}>
        Dashboard
      </Typography>
      <Select value={value} sx={{ marginBottom: 2, border: "none" }} onChange={(e) => setValue(e.target.value)}>
        <MenuItem value={"week"} selected>
          Trong tuần
        </MenuItem>
        <MenuItem value={"today"}>Hôm nay</MenuItem>
        <MenuItem value={"year"}>Trong năm</MenuItem>
        <MenuItem value={"month"}>Trong tháng</MenuItem>
        <MenuItem value={"lastMonth"}>Tháng trước</MenuItem>
        <MenuItem value={"7DaysLater"}>7 ngày gần đây</MenuItem>
        <MenuItem value={"30DaysLater"}>30 ngày gần đây</MenuItem>
        <MenuItem value={"custome"}>Tùy chọn</MenuItem>
      </Select>
      <Grid container rowSpacing={1} columnSpacing={4} sx={{ paddingBottom: 2 }}>
        {/* row 1 */}
        <Grid item xs={12} sm={6} md={4} lg={4}>
          <MainCard>
            <Typography sx={{ paddingBottom: 2 }}>Số máy nhánh</Typography>
            <Typography variant="h4" color="inherit">
              2
            </Typography>
          </MainCard>
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={4}>
          <MainCard>
            <Typography sx={{ paddingBottom: 2 }}>Tổng số cuộc gọi</Typography>
            <Typography variant="h4" color="inherit">
              39
            </Typography>
          </MainCard>
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={4}>
          <MainCard>
            <Typography sx={{ paddingBottom: 2 }}>Tổng thời lượng gọi ra</Typography>
            <Typography variant="h4" color="inherit">
              79 giây
            </Typography>
          </MainCard>
        </Grid>
      </Grid>
      <TableContainer component={Paper} elevation={0} sx={{ borderRadius: "16px" }}>
        <Table aria-label="customized table">
          <TableHead>
            <TableCell colSpan={5}>Thống kê theo máy nhánh</TableCell>
          </TableHead>
          <TableHead>
            <TableRow>
              <StyledTableCell>Máy nhánh</StyledTableCell>
              <StyledTableCell align="right">Tổng số cuộc gọi</StyledTableCell>
              <StyledTableCell align="right">Cuộc gọi thành công</StyledTableCell>
              <StyledTableCell align="right">Cuộc gọi thất bại</StyledTableCell>
              <StyledTableCell align="right">Thời lượng gọi ra</StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {visibleRows.map((row) => (
              <StyledTableRow key={`invitation_${row.id}`}>
                <StyledTableCell component="th" scope="row">
                  {`${row.id}. ${row.device}`}
                </StyledTableCell>
                <StyledTableCell align="right">{row.totalCall}</StyledTableCell>
                <StyledTableCell align="right">{row.successCall}</StyledTableCell>
                <StyledTableCell align="right">{row.failedCall}</StyledTableCell>
                <StyledTableCell align="right">{row.duration}</StyledTableCell>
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

export default DashboardDefault;
