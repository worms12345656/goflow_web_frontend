import { useEffect, useState } from "react";
// material-ui
import BasicDropDown from "@/components/BasicDropDown";
import BasicTextField from "@/components/BasicTextField";
import TablePaginationActions from "@/components/TablePaginationActions";
import { useDrawer } from "@/components/informationDrawer/useDrawer";
import { useTableAction } from "@/utils/pagination";
import { Box, Button, Card, Grid, Stack, Typography } from "@mui/material";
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
import { useNavigate, useParams } from "react-router";
import { EnhancedTableHead, NoData, StyledTableCell, StyledTableRow } from "@/components/Table";
import OrgPageHeader from "@/components/cards/OrgPageHeader";
import NumberCard from "@/components/core/statistic/NumberCard";
import apiClient from "@/js/core/ApiClient";
import { useLoaderData } from "@/components/data/useLoaderData";
import { RESPONSE_STATUS_OK } from "@/js/Constant";
import Chip from "@mui/material/Chip";
import { useDispatch, useSelector } from "react-redux";
import { setTemplates } from "@/store/reducers/template";
import BasicBackdrop from "@/components/core/BasicBackdrop";

const headCells = [
  {
    id: "templateId",
    label: "Template Id"
  },
  {
    id: "templateName",
    label: "Template name"
  },
  {
    id: "templateTag",
    label: "Template tag"
  },
  {
    id: "status",
    label: "Status"
  },
  {
    id: "templateQuality",
    label: "Template quality"
  }
];

const rows = [
  {
    templateId: 359592,
    templateName: "Thông báo cảm ơn khách mời",
    createdTime: 0,
    status: "ENABLE",
    createdTime: "121324134"
  }
];

// ==============================|| DASHBOARD - DEFAULT ||============================== //

const ZNSTemplateOverview = ({ templates }) => {
  const { t } = useTranslation();

  // TODO: get data from redux
  const totalTemplates = templates.length;
  const activeTemplates = templates.filter((template) => template.status === "ENABLE").length;
  const templateLevel = 2;

  return (
    <>
      <Grid
        container
        direction="row"
        justifyContent="space-around"
        alignItems="center"
        spacing={{
          lg: 2.75,
          md: 2.75,
          sm: 3,
          xs: 3
        }}
        sx={{ mt: 10, pt: 10 }}
      >
        <Grid item xs={12} sm={12} md={4} lg={4}>
          <NumberCard title={t("Total templates")} count={totalTemplates} />
        </Grid>
        <Grid item xs={12} sm={12} md={4} lg={4}>
          <NumberCard title={t("Active templates")} count={activeTemplates} />
        </Grid>
        <Grid item xs={12} sm={12} md={4} lg={4}>
          <NumberCard title={t("Template level")} count={templateLevel} />
        </Grid>
      </Grid>
    </>
  );
};

export const TemplateStatus = ({ status }) => {
  const { t } = useTranslation();
  if (status === "ENABLE") {
    return <Chip label={t("Active")} color={"success"} />;
  } else if (status === "PENDING_REVIEW") {
    return <Chip label={t("Reviewing")} color={"warning"} />;
  } else if (status === "DISABLE") {
    return <Chip label={t("Active")} color={"grey"} />;
  } else if (status === "REJECT") {
    return <Chip label={t("Rejected")} color={"error"} />;
  }
  return <Chip label={t("Undefined")} color={"secondary"} />;
};

export const TemplateQuality = ({ quality }) => {
  const { t } = useTranslation();
  if (quality === "HIGH") {
    return <Chip label={t("High")} color={"primary"} />;
  }
  if (quality === "MEDIUM") {
    return <Chip label={t("Medium")} color={"secondary"} />;
  }
  if (quality === "LOW") {
    return <Chip label={t("Low")} color={"info"} />;
  }
  return <Chip label={t("Undefined")} color={"primary"} />;
};

const ZNSTemplate = () => {
  const { t } = useTranslation();
  const [view, setView] = useState("list");
  const [state, setState] = useState("state");
  const [direction, setDirection] = useState("direction");
  const [filter, setFilter] = useState("filter");
  const [allRecord, setAllRecord] = useState(true);
  const { open, onOpen, onClose } = useDrawer();
  const theme = useTheme();
  const { oa } = useSelector((state) => state.oa);
  const { orgId } = useParams();
  const navigate = useNavigate();
  const [templates, setTemplates] = useState([]);
  const [nameFilter, setNameFilter] = useState("");
  const [tagFilter, setTagFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(false);

  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("id");

  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const { handleChangePage, handleChangeRowsPerPage, visibleRows, page, rowsPerPage, getComparator, countData, setPage } = useTableAction(
    templates
      .filter((item) => (statusFilter !== "all" ? item.status === statusFilter : true))
      .filter((item) => (tagFilter !== "all" ? item.templateTag === tagFilter : true))
      .filter((item) => item.templateName?.includes(nameFilter)),
    order,
    orderBy
  );

  const displayData = visibleRows;

  //filter theo status va category
  // TODO: add sort for column, add filter for tempalteTag and templateStatus,  remove the group by
  // TODO: table same as other table, hover things, click things, ...
  useEffect(() => {
    setLoading(true);
    const fetchTemplateListData = async () => {
      const response = await apiClient.get(`/oas/templates/list?oaId=${oa?.id}`);
      if (response.code === RESPONSE_STATUS_OK) {
        setTemplates(response.data.oaTemplates);
        setLoading(false);
      }
    };
    oa && fetchTemplateListData();
  }, [oa]);

  return (
    <>
      <OrgPageHeader title="Zns Templates" subTitle="Manage your templates!" />

      <ZNSTemplateOverview templates={templates} />

      <Box sx={{ pt: 2 }}>
        <Card sx={{ padding: 2, marginBottom: 2, borderRadius: "16px", boxShadow: "inherit", border: "1px solid", borderColor: "#e6ebf1" }}>
          <Stack direction={"row"} sx={{ gap: 2, alignItems: "center" }}>
            <BasicTextField
              placeholder={t("Template name")}
              label={t("Template name")}
              onChange={(e) => {
                setPage(0), setNameFilter(e.target.value);
              }}
            />
            <BasicDropDown
              sx={{ width: 170 }}
              label={t("Template tag")}
              value={tagFilter}
              items={[
                { label: "All", value: "all" },
                { label: "TRANSACTION", value: "TRANSACTION" },
                { label: "CUSTOMER_CARE", value: "CUSTOMER_CARE" },
                { label: "PROMOTION", value: "PROMOTION" }
              ]}
              onChange={(e) => {
                setPage(0);
                setTagFilter(e.target.value);
              }}
            />
            <BasicDropDown
              sx={{ width: 170 }}
              label={t("Status")}
              value={statusFilter}
              items={[
                { label: "All", value: "all" },
                { label: "ENABLE", value: "ENABLE" },
                { label: "PENDING_REVIEW", value: "PENDING_REVIEW" },
                { label: "DISABLE", value: "DISABLE" },
                { label: "REJECT", value: "REJECT" }
              ]}
              onChange={(e) => {
                setPage(0);
                setStatusFilter(e.target.value);
              }}
            />
          </Stack>
        </Card>
        <TableContainer component={Paper} elevation={0} sx={{ borderRadius: "16px" }}>
          <Table aria-label="customized table">
            <EnhancedTableHead
              headCells={headCells}
              order={order}
              orderBy={orderBy}
              onRequestSort={handleRequestSort}
              hasAction={true}
            ></EnhancedTableHead>
            <TableBody>
              {displayData.length > 0 ? (
                displayData.map((row) => (
                  <StyledTableRow key={`template_${row.templateId}`}>
                    <StyledTableCell>{row.templateId}</StyledTableCell>
                    <StyledTableCell>{row.templateName}</StyledTableCell>
                    <StyledTableCell>{row.templateTag}</StyledTableCell>
                    <StyledTableCell>
                      <TemplateStatus status={row.status} />
                    </StyledTableCell>
                    <StyledTableCell>
                      <TemplateQuality quality={row.templateQuality} />
                    </StyledTableCell>
                    <StyledTableCell>
                      <Button variant="outlined" onClick={() => navigate(`/orgs/1/zns/template/${row.templateId}`)}>
                        {t("View detail")}
                      </Button>
                    </StyledTableCell>
                  </StyledTableRow>
                ))
              ) : (
                <NoData />
              )}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TablePagination
                  rowsPerPageOptions={[5, 10, 25, { label: "All", value: -1 }]}
                  colSpan={6}
                  count={countData}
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
                  labelRowsPerPage={t("Rows per page:")}
                  onPageChange={handleChangePage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                  ActionsComponent={TablePaginationActions}
                />
              </TableRow>
            </TableFooter>
          </Table>
        </TableContainer>
      </Box>
      <BasicBackdrop open={loading} />
    </>
  );
};

export default ZNSTemplate;
