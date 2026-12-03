import { Delete, KeyboardArrowLeft, KeyboardArrowRight } from "@mui/icons-material";
import FirstPageIcon from "@mui/icons-material/FirstPage";
import LastPageIcon from "@mui/icons-material/LastPage";
import { Button, Typography, TableSortLabel } from "@mui/material";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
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
import { useMemo, useState } from "react";
import { visuallyHidden } from "@mui/utils";
import { useTranslation } from "react-i18next";

export const StyledTableRow = styled(TableRow)(({ theme }) => ({
  ":hover": {
    backgroundColor: "#EFF0F1"
  }
}));

export const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: "#EFF0F1",
    color: theme.palette.common
  }
}));

export const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  borderRadius: "16px"
}));

function getComparator(order, orderBy) {
  return order === "desc" ? (a, b) => descendingComparator(a, b, orderBy) : (a, b) => -descendingComparator(a, b, orderBy);
}

export function EnhancedTableHead(props) {
  const { t } = useTranslation();
  const { order, orderBy, numSelected, rowCount, onRequestSort, headCells, hasAction } = props;
  const createSortHandler = (property) => (event) => {
    onRequestSort(event, property);
  };

  return (
    <TableHead>
      <StyledTableRow>
        {headCells.map((headCell) => (
          <StyledTableCell key={headCell.id} sortDirection={orderBy === headCell.id ? order : false}>
            <TableSortLabel
              active={orderBy === headCell.id}
              direction={headCell.noSort ? undefined : orderBy === headCell.id ? order : "asc"}
              onClick={createSortHandler(headCell.id)}
              disabled={headCell.noSort}
            >
              {t(headCell.label)}
              {orderBy === headCell.id && orderBy !== "action" ? (
                <Box component="span" sx={visuallyHidden}>
                  {order === "desc" ? "sorted descending" : "sorted ascending"}
                </Box>
              ) : null}
            </TableSortLabel>
          </StyledTableCell>
        ))}
        {props.hasAction && <StyledTableCell>{t("Action")}</StyledTableCell>}
      </StyledTableRow>
    </TableHead>
  );
}

export const NoData = () => {
  const { t } = useTranslation();
  return (
    <StyledTableRow>
      <StyledTableCell colSpan={10} sx={{ textAlign: "center" }}>
        {t("No data")}
      </StyledTableCell>
    </StyledTableRow>
  );
};
