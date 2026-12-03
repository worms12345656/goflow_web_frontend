import { useEffect, useState } from "react";
// material-ui
import { EnhancedTableHead, NoData, StyledTableCell, StyledTableRow } from "@/components/Table";
import TablePaginationActions from "@/components/TablePaginationActions";
import OrgPageHeader from "@/components/cards/OrgPageHeader";
import NumberCard from "@/components/core/statistic/NumberCard";
import { RESPONSE_STATUS_OK } from "@/js/Constant";
import apiClient from "@/js/core/ApiClient";
import { useTableAction } from "@/utils/pagination";
import AddIcon from "@mui/icons-material/Add";
import FileUploadIcon from "@mui/icons-material/FileUpload";
import LabelIcon from "@mui/icons-material/Label";
import { Box, Button, Card, Grid, IconButton, Stack, Tooltip, Typography } from "@mui/material";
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
import AddCustomer from "./cards/addCustomer";
import UploadCustomerList from "./cards/addCustomerByFile";
import DetailCustomer from "./cards/editCustomer";
import CustomerDetail from "./cards/customerDetail";
import { countUniqueTags } from "@/utils/convert";
import BasicBackdrop from "@/components/core/BasicBackdrop";

const headCells = [
  {
    id: "name",
    label: "Customer name"
  },
  {
    id: "phone",
    label: "Phone"
  },
  {
    id: "address",
    label: "Address"
  },
  {
    id: "tags",
    label: "Tags"
  }
];

// ==============================|| DASHBOARD - DEFAULT ||============================== //

const CustomerOverview = ({ customers }) => {
  const { t } = useTranslation();

  // TODO: get data from redux
  const totalCustomers = customers.length;
  const totalTags = countUniqueTags(customers);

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
          <NumberCard title={t("Total customers")} count={totalCustomers} />
        </Grid>
        <Grid item xs={12} sm={12} md={6} lg={6}>
          <NumberCard title={t("Total tags")} count={totalTags} />
        </Grid>
      </Grid>
    </>
  );
};

const rows = [
  {
    id: 1,
    name: "heleo",
    phone: "p12341234",
    address: "12341324",
    tags: ["123", "xina"]
  }
];

const Customer = () => {
  const { t } = useTranslation();
  const [view, setView] = useState("list");
  const [state, setState] = useState("state");
  const [direction, setDirection] = useState("direction");
  const [filter, setFilter] = useState("filter");
  const [allRecord, setAllRecord] = useState(true);
  const [openAddtag, setOpenAddTag] = useState(false);
  const [openUploadCustomerList, setOpenUploadCustomerList] = useState(false);
  const [openAddCustomer, setOpenAddCustomer] = useState(false);
  const [openCustomerDetail, setOpenCustomerDetail] = useState(false);
  const theme = useTheme();
  const { oa } = useSelector((state) => state.oa);
  const { user } = useSelector((state) => state.auth);
  const { orgId } = useParams();
  // const { customers } = useSelector((state) => state.customers);
  const [customers, setCustomers] = useState([]);
  const [customer, setCustomer] = useState();
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [selectedId, setSelectedId] = useState();
  const dispatch = useDispatch();

  const { handleChangePage, handleChangeRowsPerPage, visibleRows, page, rowsPerPage, getComparator, countData, setPage } =
    useTableAction(customers);
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("id");

  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const fetchCustomerListData = async () => {
    const response = await apiClient.get(`/customers?oaId=${oa?.id}`);
    if (response.code === RESPONSE_STATUS_OK) {
      setCustomers(response.data.customers);
      setLoading(false);
      // dispatch(setCustomers(response.data.customers));
    }
  };

  // TODO: add sort for column, add filter for tempalteTag and templateStatus,  remove the group by
  // TODO: table same as other table, hover things, click things, ...
  useEffect(() => {
    setLoading(true);
    oa && fetchCustomerListData();
  }, [oa]);

  const fetchCustomerData = async (selectedId) => {
    // setCustomer({ id: 1, name: "heleo", phone: "p12341234", address: "12341324", tags: ["123", "xina"] });
    const response = await apiClient.get(`/customers/get?customerId=${selectedId}`);
    if (response.code === RESPONSE_STATUS_OK) {
      const customer = response.data.customer;
      setCustomer(response.data.customer);
      // setCustomer({ id: 1, name: "heleo", phone: "p12341234", address: "12341324", tags: ["123", "xina"] });
    } else {
      // navigate("/500");
    }
  };
  // useEffect(() => {

  //   fetchCustomerData();
  // }, [selectedId]);

  return (
    <>
      <OrgPageHeader title={t("Organization Customers")} subTitle={t("Here is the list customers belong to Org")} />

      <CustomerOverview customers={customers} />

      <Box sx={{ pt: 2 }}>
        {user && user.role === "admin" && (
          <Card
            sx={{ padding: 2, marginBottom: 2, borderRadius: "16px", boxShadow: "inherit", border: "1px solid", borderColor: "#e6ebf1" }}
          >
            <Stack direction={"row"} sx={{ justifyContent: "flex-end", alignItems: "center" }}>
              {/* <BasicTextField sx={{ width: 400 }} placeholder="Tìm theo tên" /> */}
              <Stack direction={"row"} sx={{ alignItems: "center", gap: 1 }}>
                {/* <BasicDropDown label="Sắp xếp theo" sx={{ width: 300 }} onChange={() => {}} value={""} items={[{ item: "", value: "" }]} /> */}
                <Button variant="contained" startIcon={<AddIcon />} onClick={() => setOpenAddCustomer(true)} sx={{ borderRadius: "10px" }}>
                  {t("Add new customer")}
                </Button>
                <Button
                  variant="contained"
                  startIcon={<FileUploadIcon />}
                  onClick={() => setOpenUploadCustomerList(true)}
                  sx={{ borderRadius: "10px" }}
                >
                  {t("Import from files")}
                </Button>
              </Stack>
            </Stack>
          </Card>
        )}

        <TableContainer component={Paper} elevation={0} sx={{ borderRadius: "16px" }}>
          <Table aria-label="customized table">
            <EnhancedTableHead
              headCells={headCells}
              order={order}
              orderBy={orderBy}
              onRequestSort={handleRequestSort}
              hasAction={user && user.role === "admin"}
            ></EnhancedTableHead>
            <TableBody>
              {visibleRows.length > 0 ? (
                visibleRows.sort(getComparator(order, orderBy)).map((row) => (
                  <StyledTableRow
                    key={`customer_${row.id}`}
                    onClick={async (e) => {
                      e.stopPropagation();
                      await fetchCustomerData(row.id);
                      setOpenCustomerDetail(true);
                    }}
                  >
                    <StyledTableCell>
                      <Box sx={{ display: "flex", alignItems: "center" }}>
                        <Typography>{row?.name}</Typography>
                      </Box>
                    </StyledTableCell>
                    <StyledTableCell>{row?.phone}</StyledTableCell>
                    <StyledTableCell>{row?.address}</StyledTableCell>
                    <StyledTableCell>
                      <Stack direction="row" gap={1}>
                        {row?.tags.map((item, index) => item && <Chip key={`${row?.tags}_${index}`} label={item}></Chip>)}
                      </Stack>
                    </StyledTableCell>
                    {user && user.role === "admin" && (
                      <StyledTableCell>
                        <Tooltip title={t("Edit Customer")}>
                          <IconButton
                            color="primary"
                            aria-label="tag"
                            onClick={async (e) => {
                              e.stopPropagation();
                              await fetchCustomerData(row.id);
                              setOpenAddTag(true);
                            }}
                          >
                            <LabelIcon />
                          </IconButton>
                        </Tooltip>
                      </StyledTableCell>
                    )}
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
      <DetailCustomer
        open={openAddtag}
        onClose={() => setOpenAddTag(false)}
        oaId={oa?.id}
        customer={customer}
        fetchCustomerListData={fetchCustomerListData}
      ></DetailCustomer>
      <AddCustomer
        fetchCustomerListData={fetchCustomerListData}
        open={openAddCustomer}
        onClose={() => setOpenAddCustomer(false)}
        oaId={oa?.id}
      ></AddCustomer>
      <CustomerDetail open={openCustomerDetail} onClose={() => setOpenCustomerDetail(false)} customer={customer}></CustomerDetail>
      <UploadCustomerList
        open={openUploadCustomerList}
        onClose={() => setOpenUploadCustomerList(false)}
        oaId={oa?.id}
        fetchCustomerListData={fetchCustomerListData}
      ></UploadCustomerList>
      <BasicBackdrop open={loading} />
    </>
  );
};

export default Customer;
