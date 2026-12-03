import { useEffect, useState } from "react";
// material-ui
import BasicDropDown from "@/components/BasicDropDown";
import { EnhancedTableHead, NoData, StyledTableCell, StyledTableRow } from "@/components/Table";
import TablePaginationActions from "@/components/TablePaginationActions";
import OrgPageHeader from "@/components/cards/OrgPageHeader";
import NumberCard from "@/components/core/statistic/NumberCard";
import { useDrawer } from "@/components/informationDrawer/useDrawer";
import { RESPONSE_STATUS_OK } from "@/js/Constant";
import apiClient from "@/js/core/ApiClient";
import { useTableAction } from "@/utils/pagination";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import DoNotDisturbIcon from "@mui/icons-material/DoNotDisturb";
import LabelIcon from "@mui/icons-material/Label";
import { Avatar, Box, Card, Grid, IconButton, Stack, Tooltip, Typography } from "@mui/material";
import Chip from "@mui/material/Chip";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import TableFooter from "@mui/material/TableFooter";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import { useTheme } from "@mui/material/styles";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router";
import AddTagOaCustomer from "./cards/addTagOaCustomer";
import BasicBackdrop from "@/components/core/BasicBackdrop";
import EditIcon from '@mui/icons-material/Edit';
import UpdateOACustomerInfo from "./form/UpdateOACustomerInfo";

const headCells = [
  {
    id: "displayName",
    label: "Customer name"
  },
  {
    id: "isFollower",
    label: "Is Follower"
  },
  {
    id: "tags",
    label: "Customer Tag"
  },
  {
    id: "lastInteractionDate",
    label: "Last Interaction"
  }
];

// ==============================|| DASHBOARD - DEFAULT ||============================== //

const CustomerOAOverview = ({ oaCustomers }) => {
  const { t } = useTranslation();

  // TODO: get data from redux
  const totalOACustomers = oaCustomers.length;
  const totalOAFollowers = oaCustomers.filter((customer) => customer.isFollower).length;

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
        <Grid item xs={12} sm={12} md={6} lg={6}>
          <NumberCard title={t("Total OA customers")} count={totalOACustomers} />
        </Grid>
        <Grid item xs={12} sm={12} md={6} lg={6}>
          <NumberCard title={t("Total OA followers")} count={totalOAFollowers} />
        </Grid>
      </Grid>
    </>
  );
};

const CustomerOA = () => {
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
  const [oaCustomers, setOaCustomers] = useState([]);
  const [tags, setTags] = useState([]);
  const dispatch = useDispatch();
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("id");
  const [isFollowFilter, setIsFollowFilter] = useState("all");
  const [customerOA, setCustomerOA] = useState();
  const [openAddTag, setOpenAddTag] = useState();
  const [loading, setLoading] = useState(false);

  const [openUpdateInfo, setOpenUpdateInfo] = useState(false);
  

  const { handleChangePage, handleChangeRowsPerPage, visibleRows, page, rowsPerPage, getComparator, countData, setPage } = useTableAction(
    oaCustomers.filter((item) => (isFollowFilter !== "all" ? (isFollowFilter === "isFollow" ? item.isFollower : !item.isFollower) : true)),
    order,
    orderBy
  );
  const displayData = visibleRows;

  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const fetchOACustomerListData = async () => {
    const response = await apiClient.get(`/oas/customers/list?oaId=${oa?.id}`);
    if (response.code === RESPONSE_STATUS_OK) {
      setOaCustomers(response.data.oaCustomers);
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    oa && fetchOACustomerListData();
  }, [oa]);

  console.log(tags);

  return (
    <>
      <OrgPageHeader title={t("OA Customers")} subTitle={t("Here is the list customers that reached to OA")} />

      <CustomerOAOverview oaCustomers={oaCustomers} />

      <Box sx={{ pt: 2 }}>
        <Card
          sx={{
            padding: 2,
            marginBottom: 2,
            borderRadius: "16px",
            boxShadow: "inherit",
            border: "1px solid",
            borderColor: "#e6ebf1"
          }}
        >
          <Stack direction={"row"} sx={{ alignItems: "center", gap: 2 }}>
            <BasicDropDown
              sx={{ width: 170 }}
              label={t("isFollower")}
              value={isFollowFilter}
              items={[
                { label: "All", value: "all" },
                { label: "IsFollow", value: "isFollow" },
                { label: "UnFollow", value: "unFollow" }
              ]}
              onChange={(e) => {
                setPage(0);
                setIsFollowFilter(e.target.value);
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
                  <StyledTableRow key={`customer_oa_${row.id}`}>
                    <StyledTableCell>
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        <Avatar src={row.avatar} alt={row.displayName} sx={{ width: 40, height: 40, marginRight: 2 }} />
                        <Typography>{row.displayName}</Typography>
                      </Box>
                    </StyledTableCell>
                    <StyledTableCell>
                      {row.isFollower ? <CheckCircleOutlineIcon color="success" /> : <DoNotDisturbIcon color="error" />}
                    </StyledTableCell>
                    <StyledTableCell>
                      <Stack direction="row" gap={1}>
                        {row?.tags.map((item, index) => (
                          <Chip key={`tags_${index}_${row.id}`} label={`${item}`}></Chip>
                        ))}
                      </Stack>
                    </StyledTableCell>
                    <StyledTableCell>{row.lastInteractionDate}</StyledTableCell>
                    <StyledTableCell>
                      <Tooltip title={t("Tag customer")}>
                        <IconButton
                          color="primary"
                          aria-label="tag"
                          onClick={() => {
                            setOpenAddTag(true);
                            setCustomerOA(row);
                          }}
                        >
                          <LabelIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title={t("Update information")}>
                        <IconButton
                          color="primary"
                          aria-label="tag"
                          onClick={() => {
                            setOpenUpdateInfo(true);
                            setCustomerOA(row);
                          }}
                        >
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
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

      <AddTagOaCustomer
        customerOA={customerOA}
        open={openAddTag}
        onClose={() => setOpenAddTag(false)}
        fetchOACustomerListData={fetchOACustomerListData}
        oa={oa}
      ></AddTagOaCustomer>
      
      <UpdateOACustomerInfo 
        customerOA={customerOA}
        open={openUpdateInfo}
        onClose={() => setOpenUpdateInfo(false)}
        fetchOACustomerListData={fetchOACustomerListData}
        oa={oa}
      />
      <BasicBackdrop open={loading} />
    </>
  );
};

export default CustomerOA;
