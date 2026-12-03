import { useState } from "react";
// material-ui

import TablePaginationActions from "@/components/TablePaginationActions";
import { useTableAction } from "@/utils/pagination";
import { Button, Stack, TextField, Typography } from "@mui/material";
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

function createData(id, name, phone, createDate, note) {
  return { id, name, phone, createDate, note };
}

const rows = [
  createData("1286951257096104137", "1-Office anh Thái", "0378439257", "25/04/2023", "-"),
  createData("1276975429868084295", "PS dev", "02899989944", "15/02/2023", "Dùng để test"),
  createData("1275942334680257767", "Tuấn Anh", "0932564321", "08/02/2023", "-"),
  createData("1275939060906915316", "Thi", "0983456732", "08/02/2023", "-"),
  createData("1275689218605506011", "An Trường", "0798922901", "06/02/2023", "-"),
  createData("1275649954819176910", "hanh", "0939489436", "06/02/2023", "-"),
  createData("1275645038624316184", "Anh Thảo", "0582416701", "06/02/2023", "-")
];

// ==============================|| DASHBOARD - DEFAULT ||============================== //

const Phonebook = () => {
  const { t } = useTranslation();
  const [allRecord, setAllRecord] = useState(true);
  const theme = useTheme();
  const { handleChangePage, handleChangeRowsPerPage, visibleRows, page, rowsPerPage } = useTableAction(rows);

  return (
    <>
      <Typography variant="h2" sx={{ paddingBottom: 3 }}>
        PhoneBook
      </Typography>
      <Stack direction={"row"} sx={{ justifyContent: "space-between", marginBottom: 2 }}>
        <Stack direction={"row"}>
          <SelectedText text={"Báo cáo"} selected={allRecord} sx={{ marginRight: 2 }} onClick={() => setAllRecord(true)}></SelectedText>
          <SelectedText text={"Danh sách gửi tin"} selected={!allRecord} onClick={() => setAllRecord(false)}></SelectedText>
          <SelectedText text={"Import"} selected={!allRecord} onClick={() => setAllRecord(false)}></SelectedText>
        </Stack>
        <Stack direction={"row"} gap={2}>
          <Button variant="contained">Thêm liên hệ</Button>
        </Stack>
      </Stack>
      <Stack direction={"row"} sx={{ justifyContent: "flex-start", marginBottom: 2 }} gap={1}>
        <TextField id="outlined-basic" label="Tên" variant="outlined" placeholder="Tên" />
        <TextField id="outlined-basic" label="Số điện thoại" variant="outlined" placeholder="Số điện thoại" />
      </Stack>
      <TableContainer component={Paper} elevation={0}>
        <Table sx={{ border: "none" }} aria-label="customized table">
          <TableHead sx={{ border: "none" }}>
            <TableRow sx={{ border: "none" }}>
              <StyledTableCell>
                <strong>MÃ</strong>
              </StyledTableCell>
              <StyledTableCell>
                <strong>TÊN</strong>
              </StyledTableCell>
              <StyledTableCell>
                <strong>SỐ ĐIỆN THOẠI</strong>
              </StyledTableCell>
              <StyledTableCell>
                <strong>NGÀY TẠO</strong>
              </StyledTableCell>
              <StyledTableCell>
                <strong>GHI CHÚ</strong>
              </StyledTableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {visibleRows.map((row) => (
              <StyledTableRow key={`phonebook_${row.id}`}>
                <StyledTableCell>{row.id}</StyledTableCell>
                <StyledTableCell>{row.name}</StyledTableCell>
                <StyledTableCell>{row.phone}</StyledTableCell>
                <StyledTableCell>{row.createDate}</StyledTableCell>
                <StyledTableCell>{row.note}</StyledTableCell>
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

export default Phonebook;
