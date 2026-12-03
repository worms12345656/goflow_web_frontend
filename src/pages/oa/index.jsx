import { useTableAction } from "@/utils/pagination";
import { PlusCircleOutlined } from "@ant-design/icons";
import { Edit, KeyboardArrowLeft, KeyboardArrowRight, Remove } from "@mui/icons-material";
import FirstPageIcon from "@mui/icons-material/FirstPage";
import LastPageIcon from "@mui/icons-material/LastPage";
import { Button, Typography, Grid, Stack } from "@mui/material";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Card from "@mui/material/Card";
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
import { useTranslation } from "react-i18next";
import TablePaginationActions from "@/components/TablePaginationActions";
import Logo from "@/components/Logo/Logo";
import { RowStyled, Information, Label } from "@/components/information/information";

const data = {
  id: 1,
  name: "Công ty ABC",
  description: "Phát triển, thịnh vượng, đồng hành",
  category: "nội thất",
  status: "active",
  data: {},
  createdAt: "2024-12-10T00:34:55.152Z",
  updatedAt: "2024-12-10T00:34:55.152Z"
};

// ==============================|| DASHBOARD - DEFAULT ||============================== //

const OA = () => {
  const { t } = useTranslation();
  const [state, setState] = useState("state");
  const [direction, setDirection] = useState("direction");
  const [filter, setFilter] = useState("filter");
  const [allRecord, setAllRecord] = useState(true);
  const theme = useTheme();

  return (
    <>
      <Typography variant="h2" sx={{ paddingBottom: 3 }}>
        {t("OA Information")}
      </Typography>
      <Card sx={{ borderRadius: "16px", boxShadow: theme.customShadows.z1 }}>
        <Stack>
          <RowStyled>
            <Label label="Name" sx={{ width: 300 }} /> <Information>{data.name}</Information>
          </RowStyled>
          <RowStyled>
            <Label label="Description" sx={{ width: 300 }} /> <Information>{data.description}</Information>
          </RowStyled>
          <RowStyled>
            <Label label="Category" sx={{ width: 300 }} /> <Information>{data.category}</Information>
          </RowStyled>
          <RowStyled>
            <Label label="Status" sx={{ width: 300 }} /> <Information>{data.status}</Information>
          </RowStyled>
        </Stack>
      </Card>
    </>
  );
};

export default OA;
