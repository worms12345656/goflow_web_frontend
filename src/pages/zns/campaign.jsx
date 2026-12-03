import { useEffect, useState } from "react";
// material-ui
import BasicDateTimePicker from "@/components/BasicTimeDatePicker";

import TablePaginationActions from "@/components/TablePaginationActions";
import { useTableAction } from "@/utils/pagination";
import {
  Button,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
  Grid,
  Card,
  Pagination,
  Box,
  Tooltip,
  IconButton,
  Chip
} from "@mui/material";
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
import { Delete, Download, FileDownload } from "@mui/icons-material";
import BasicDropDown from "@/components/BasicDropDown";
import BasicTextField from "@/components/BasicTextField";
import { EnhancedTableHead, NoData, StyledTableCell, StyledTableContainer, StyledTableRow } from "@/components/Table";
import OrgPageHeader from "@/components/cards/OrgPageHeader";
import AddIcon from "@mui/icons-material/Add";
import apiClient from "@/js/core/ApiClient";
import { RESPONSE_STATUS_OK } from "@/js/Constant";
import { useParams } from "react-router";
import CloseIcon from "@mui/icons-material/Close";
import EditIcon from "@mui/icons-material/Edit";
import AutoGraphIcon from "@mui/icons-material/AutoGraph";
import BasicConfirmForm from "@/components/core/BasicConfirmForm";
import SendIcon from "@mui/icons-material/Send";
import ConfirmSendCampaign from "./form/ConfirmSendCampaign";
import NumberCard from "@/components/core/statistic/NumberCard";
import CreateCampaign from "./form/CreateCampaign";
import { useDispatch, useSelector } from "react-redux";
import UpdateCampaign from "./form/UpdateCampaign";
import Metric from "./form/Metric";
import { useAppDispatch } from "@/store";
import { convertDate, convertToDateTime } from "@/utils/datetime";
import { getBackendDomain } from "@/js/core/Domain";
import BasicBackdrop from "@/components/core/BasicBackdrop";

export const CampaignStatus = ({ status }) => {
  const { t } = useTranslation();
  if (status === "sent") {
    return <Chip label={t("Sent")} color={"success"} />;
  }
  if (status === "created") {
    return <Chip label={t("Created")} color={"info"} />;
  }
  if (status === "ready") {
    return <Chip label={t("Ready")} color={"primary"} />;
  }
  return <Chip label={t("Undefined")} color={"secondary"} />;
};


const headCells = [
  {
    id: "name",
    label: "Campaign name"
  },
  {
    id: "templateId",
    label: "Used template"
  },
  {
    id: "status",
    label: "Status"
  },
  {
    id: "createdAt",
    label: "Created at"
  },
  {
    id: "sendTime",
    label: "Scheduled at"
  }
];

const ZNSCampaignOverview = ({ campaigns }) => {
  const { t } = useTranslation();

  const totalCampaign = campaigns.length;
  const totalSentCampaign = campaigns.filter((campaigns) => campaigns.status === "sent").length;
  const totalPendingCampaign = campaigns.filter((campaigns) => campaigns.status !== "sent").length;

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
        sx={{ pt: 5 }}
      >
        <Grid item xs={12} sm={12} md={4} lg={4}>
          <NumberCard title={t("Total campaign")} count={totalCampaign} />
        </Grid>
        <Grid item xs={12} sm={12} md={4} lg={4}>
          <NumberCard title={t("Total sent campaign")} count={totalSentCampaign} />
        </Grid>
        <Grid item xs={12} sm={12} md={4} lg={4}>
          <NumberCard title={t("Total pending campaign")} count={totalPendingCampaign} />
        </Grid>
      </Grid>
    </>
  );
};

const ZnsCampaign = () => {
  const { t } = useTranslation();
  const [view, setView] = useState("list");
  const [state, setState] = useState("state");
  const [direction, setDirection] = useState("direction");
  const [filter, setFilter] = useState("filter");
  const [allRecord, setAllRecord] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const dispatch = useAppDispatch();
  const { oa } = useSelector((state) => state.oa);
  const { user } = useSelector((state) => state.auth);
  const [campaigns, setCampaigns] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(false);
  const theme = useTheme();

  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("id");
  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const { handleChangePage, handleChangeRowsPerPage, visibleRows, page, rowsPerPage, getComparator, countData, setPage } = useTableAction(
    campaigns.filter((item) => (statusFilter !== "all" ? item.status === statusFilter : true)),
    order,
    orderBy
  );

  const { orgId } = useParams();
  const displayData = visibleRows;

  const fetchCampaignListData = async () => {
    const response = await apiClient.get(`/oas/zns-campaign/list?oaId=${oa?.id}`);
    if (response.code === RESPONSE_STATUS_OK) {
      setCampaigns(response.data.oaZnsCampaigns);
      setLoading(false);
    }
  };

  // TODO: add sort for column, add filter for tempalteTag and templateStatus,  remove the group by
  // TODO: table same as other table, hover things, click things, ...
  useEffect(() => {
    setLoading(true);
    const fetchTemplateListData = async () => {
      const response = await apiClient.get(`/oas/templates/list?oaId=${oa?.id}`);
      if (response.code === RESPONSE_STATUS_OK) {
        setTemplates(response.data.oaTemplates.filter((item) => item.status === "ENABLE"));
      }
    };
    oa && fetchTemplateListData();
    oa && fetchCampaignListData();
  }, [oa]);

  const [openConfirmSendForm, setOpenConfirmSendForm] = useState(false);
  const [openCreateCampaign, setOpenCreateCampaign] = useState(false);
  const [openUpdateCampaign, setOpenUpdateCampaign] = useState(false);
  const [openMetric, setOpenMetric] = useState(false);
  const [selectedCampaign, setSelectedCampaign] = useState(null);

  return (
    <>
      <OrgPageHeader title={t("ZNS Campaign")} subTitle={t("Where you can send campaign to your customers")} />

      <ZNSCampaignOverview campaigns={[...(campaigns || undefined)]}></ZNSCampaignOverview>

      <Card
        sx={{
          marginBottom: 2,
          padding: 2,
          marginTop: 2,
          borderRadius: "16px",
          boxShadow: "inherit",
          border: "1px solid",
          borderColor: "#e6ebf1"
        }}
      >
        <Stack direction={"row"} sx={{ justifyContent: "space-between", alignItems: "center" }}>
          <BasicDropDown
            sx={{ width: 150 }}
            label={t("Status")}
            value={statusFilter}
            items={[
              { label: "All", value: "all" },
              { label: "Sent", value: "sent" },
              { label: "Created", value: "created" },
              { label: "Ready", value: "ready" }
            ]}
            onChange={(e) => {
              setPage(0);
              setStatusFilter(e.target.value);
            }}
          />
          <Stack direction={"row"} sx={{ alignItems: "center", gap: 2 }}>
            {user && user.role === "admin" && (
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => {
                  setOpenCreateCampaign(true);
                }}
                sx={{ borderRadius: "10px" }}
              >
                {t("Create campaign")}
              </Button>
            )}
            {/* <BasicDropDown label="Sắp xếp theo" sx={{ width: 300 }} onChange={() => {}} value={""} items={[{ item: "", value: "" }]} /> */}
          </Stack>
        </Stack>
      </Card>

      <StyledTableContainer component={Paper} elevation={0}>
        <Table sx={{ border: "none" }} aria-label="customized table">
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
                <StyledTableRow key={`campaign_${row.id}`}>
                  <StyledTableCell>
                    <Typography>{row.name}</Typography>
                  </StyledTableCell>
                  <StyledTableCell>
                    <Typography>{row.templateId}</Typography>
                  </StyledTableCell>
                  <StyledTableCell>
                    <CampaignStatus status={row.status}></CampaignStatus>
                  </StyledTableCell>
                  <StyledTableCell>
                    <Typography>{convertToDateTime(row.createdAt)}</Typography>
                  </StyledTableCell>
                  <StyledTableCell>
                    <Typography>{convertToDateTime(row.sendTime)}</Typography>
                  </StyledTableCell>
                  <StyledTableCell sx={{ width: "160px" }}>
                    {row.status !== "sent" && (
                      <Tooltip title={t("Edit campaign")}>
                        <IconButton
                          color="info"
                          aria-label="edit-campaign"
                          onClick={() => {
                            setSelectedCampaign(row);
                            setOpenUpdateCampaign(true);
                          }}
                        >
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                    )}
                    {/* <Tooltip title={t("Delete campaign")}>
                              <IconButton
                                color="error"
                                aria-label="remove-member"
                                onClick={() => {
                                  // setOpenDeletePopup(true);
                                }}
                              >
                                <CloseIcon />
                              </IconButton>
                    </Tooltip> */}
                    <Tooltip title={t("Watch metric")}>
                      <IconButton
                        color="error"
                        aria-label="watch-metric"
                        onClick={() => {
                          setSelectedCampaign(row);
                          setOpenMetric(true);
                        }}
                      >
                        <AutoGraphIcon />
                      </IconButton>
                    </Tooltip>
                    {row.status === "ready" && (
                      <Tooltip title={t("Confirm send")}>
                        <IconButton
                          color="error"
                          aria-label="confirm-send"
                          onClick={() => {
                            setSelectedCampaign(row);
                            setOpenConfirmSendForm(true);
                          }}
                        >
                          <SendIcon />
                        </IconButton>
                      </Tooltip>
                    )}
                  </StyledTableCell>
                </StyledTableRow>
              ))
            ) : (
              <NoData></NoData>
            )}
          </TableBody>
          <TableFooter sx={{ border: "none" }}>
            <TableRow>
              <TablePagination
                rowsPerPageOptions={[5, 10, 25, { label: "All", value: -1 }]}
                colSpan={8}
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
      </StyledTableContainer>

      <ConfirmSendCampaign
        open={openConfirmSendForm}
        onClose={() => {
          setOpenConfirmSendForm(false);
        }}
        campaign={selectedCampaign}
        fetchCampaignListData={fetchCampaignListData}
      />

      <CreateCampaign
        open={openCreateCampaign}
        onClose={() => {
          setOpenCreateCampaign(false);
        }}
        oaId={oa?.id}
        templates={templates}
        fetchCampaignListData={fetchCampaignListData}
        theme={theme}
      />

      <UpdateCampaign
        open={openUpdateCampaign}
        onClose={() => {
          setOpenUpdateCampaign(false);
        }}
        templates={templates}
        selectedCampaign={selectedCampaign}
        fetchCampaignListData={fetchCampaignListData}
        theme={theme}
      />
      <Metric
        open={openMetric}
        onClose={() => {
          setOpenMetric(false);
        }}
        selectedCampaign={selectedCampaign}
      />
      <BasicBackdrop open={loading} />
    </>
  );
};

export default ZnsCampaign;
