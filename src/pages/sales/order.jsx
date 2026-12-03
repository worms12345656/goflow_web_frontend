import BasicTextField from "@/components/BasicTextField";
import { EnhancedTableHead, NoData, StyledTableCell, StyledTableRow } from "@/components/Table";
import TablePaginationActions from "@/components/TablePaginationActions";
import OrgPageHeader from "@/components/cards/OrgPageHeader";
import BasicDeletePopupForm from "@/components/core/BasicDeletePopupForm";
import NumberCard from "@/components/core/statistic/NumberCard";
import apiClient from "@/js/core/ApiClient";
import { useAppSelector } from "@/store";
import { useTableAction } from "@/utils/pagination";
import { Edit, PersonAdd, Remove } from "@mui/icons-material";
import { Avatar, Button, Card, Dialog, DialogActions, DialogContent, DialogTitle, Grid, IconButton, Stack, TableCell, TableHead, Tooltip } from "@mui/material";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import TableFooter from "@mui/material/TableFooter";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import { useTheme } from "@mui/material/styles";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router";
import CloseIcon from "@mui/icons-material/Close";
import EditIcon from "@mui/icons-material/Edit";
import Chip from "@mui/material/Chip";
import { useDispatch, useSelector } from "react-redux";
import { RESPONSE_STATUS_OK, SERVER_ERROR_MESSAGE } from "@/js/Constant";
import BasicBackdrop from "@/components/core/BasicBackdrop";
import ErrorDialog from "@/components/core/ErrorDialog";
import BasicSnackbar from "@/components/core/BasicSnackbar";
import BasicDropDown from "@/components/BasicDropDown";
import { convertDate } from "@/utils/datetime";
import AddIcon from '@mui/icons-material/Add';
import CreateProductForm from "./form/createProductForm";
import CreateOrderForm from "./form/createOrderForm";
import ReadMoreIcon from '@mui/icons-material/ReadMore';
import SendIcon from '@mui/icons-material/Send';
import SendConfirmOrderForm from "./form/sendConfirmOrderForm";
import BasicConfirmForm from "@/components/core/BasicConfirmForm";
import DeleteIcon from '@mui/icons-material/Delete';
import CallMadeIcon from '@mui/icons-material/CallMade';
import DoneIcon from '@mui/icons-material/Done';


const headCells = [
  {
    id: "id",
    label: "Order ID"
  },
  {
    id: "zalo_name",
    label: "Zalo"
  },
  {
    id: "customer_name",
    label: "Customer name"
  },
  {
    id: "customer_phone",
    label: "Customer phone"
  },
  {
    id: "customer_address",
    label: "Customer address"
  },
  {
    id: "items",
    label: "Order Items"
  },
  {
    id: "price",
    label: "Total price"
  },
  {
    id: "status",
    label: "Status"
  },
];



export const OrderStatus = ({ status }) => {
  const { t } = useTranslation();
  if (status === "completed") {
    return <Chip label={t("Completed")} color={"success"} />;
  } else if (status === "pending") {
    return <Chip label={t("Pending")} color={"info"} />;
  } else if (status === "cancelled") {
    return <Chip label={t("Cancelled")} color={"error"} />;
  } else if (status === "confirmed") {
    return <Chip label={t("Confirmed")} color={"warning"} />;
  }
  return <Chip label={t("Undefined")} color={"info"} />;
};

const OrderItems = ({ items }) => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  
  
  return (
    <>
      <Chip 
        label={`${items.length || 0} ${t('item')}`} 
        color="success" 
        onClick={handleOpen} 
        icon={<ReadMoreIcon/>}
      />
      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth >
        <DialogTitle
          sx={{
            backgroundColor: "var(--form-popup-title-bg-color)",
            fontWeight: "bold",
            color: "var(--form-popup-title-color)",
            display: "flex",
            justifyContent: "space-between",
            fontSize: "24px"
          }}
        >{t('Order Items')}</DialogTitle>
        <DialogContent sx={{mt:2}}>
          {items.length > 0 ? (
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>{t('Product name')}</TableCell>
                    <TableCell>{t('Price')}</TableCell>
                    <TableCell>{t('Quantity')}</TableCell>
                    <TableCell>{t('Total')}</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.product.name}</TableCell>
                      <TableCell>${item.price}</TableCell>
                      <TableCell>{item.quantity}</TableCell>
                      <TableCell>${item.total}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          ) : (
            <Typography variant="body1" sx={{ mt: 2 }}>
              {t('No items available')}
            </Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="primary" variant="contained"
          >
            {t('Close')}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};




export default function Order() {
  const theme = useTheme();
  const { t } = useTranslation();
  const [filter, setFilter] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
  const [openDialogInviteRole, setOpenDialogInviteRole] = useState(false);
  const [orders, setOrders] = useState([])
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("id");
  const [roleFilter, setRoleFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const navigate = useNavigate();
  const { orgId } = useParams();
  const [loading, setLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const [selectedId, setSelectedId] = useState();
  const { user } = useSelector((state) => state.auth);
  const { orgRole } = useSelector((state) => state.auth);
  const { oa } = useSelector((state) => state.oa);

  const dispatch = useDispatch();

  const { handleChangePage, handleChangeRowsPerPage, getComparator, page, emptyRows, rowsPerPage, visibleRows, countData, setPage } =
    useTableAction(
      orders
        .map((order) =>
          order
        )
        .filter((item) => (statusFilter !== "all" ? item.status === statusFilter : true)),
      order,
      orderBy
    );

  const displayData = visibleRows;

  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const fetchOrderListData = async () => {
    const response = await apiClient.get(`/orders/list?oaId=${oa?.id}`);
    if (response.code === RESPONSE_STATUS_OK) {
      setOrders(response.data.orders);
    }
  };

  useEffect(() => {
    oa && fetchOrderListData();
  }, [oa]);

  const isAdmin = orgRole === "admin";

  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const handleCloseSnackbar = (event, reason) => {
    if (reason === "clickaway") {
      return;
    }
    setOpenSnackbar(false);
  };
  const handleCloseDialog = () => {
    setDialogOpen(false);
    setDialogMessage("");
  };

  const onClose = () => {
    setOpenDialog(false);
  };
  const onAdd = () => {
    setOpenDialog(true);
  };

  const [openSendConfirmOrderMessageForm, setOpenSendConfirmOrderMessageForm] = useState(false);
  const [openCreateOrderForm, setOpenCreateOrderForm] = useState(false);
  const [openCancelPopup, setOpenCancelPopup] = useState(false);
  const [openDeletePopup, setOpenDeletePopup] = useState(false);
  const [openProcessPopup, setOpenProcessPopup] = useState(false);
  const [openCompletePopup, setOpenCompletePopup] = useState(false);

  
  const handleDeleteOrder = async (orderId) => {
    const data = {
      orderId: orderId,
      oaId: oa?.id
    };
    setLoading(true);
    try {
      const response = await apiClient.post("/orders/delete", data);
      setLoading(false);
      if (response.code === RESPONSE_STATUS_OK) {
        setOpenSnackbar(true);
        setSnackbarMessage(t("Order deleted"));
        await fetchOrderListData();
      } else {
        setDialogOpen(true);
        setDialogMessage(response.message);
      }
    } catch (e) {
      setDialogOpen(true);
      setDialogMessage(t(SERVER_ERROR_MESSAGE));
    } finally {
      setLoading(false);
      setOpenDeletePopup(false);
    }
  };
  const handleCancelOrder = async (orderId) => {
    const data = {
      orderId: orderId,
      oaId: oa?.id
    };
    setLoading(true);
    try {
      const response = await apiClient.post("/orders/cancel", data);
      setLoading(false);
      if (response.code === RESPONSE_STATUS_OK) {
        setOpenSnackbar(true);
        setSnackbarMessage(t("Order deleted"));
        await fetchOrderListData();
      } else {
        setDialogOpen(true);
        setDialogMessage(response.message);
      }
    } catch (e) {
      setDialogOpen(true);
      setDialogMessage(t(SERVER_ERROR_MESSAGE));
    } finally {
      setLoading(false);
      setOpenCancelPopup(false);
    }
  };
  const handleProcessOrder = async (orderId) => {
    const data = {
      orderId: orderId,
      oaId: oa?.id
    };
    setLoading(true);
    try {
      const response = await apiClient.post("/orders/process", data);
      setLoading(false);
      if (response.code === RESPONSE_STATUS_OK) {
        setOpenSnackbar(true);
        setSnackbarMessage(t("Order processing"));
        await fetchOrderListData();
      } else {
        setDialogOpen(true);
        setDialogMessage(response.message);
      }
    } catch (e) {
      setDialogOpen(true);
      setDialogMessage(t(SERVER_ERROR_MESSAGE));
    } finally {
      setLoading(false);
      setOpenCancelPopup(false);
    }
  };
  const handleCompleteOrder = async (orderId) => {
    const data = {
      orderId: orderId,
      oaId: oa?.id
    };
    setLoading(true);
    try {
      const response = await apiClient.post("/orders/complete", data);
      setLoading(false);
      if (response.code === RESPONSE_STATUS_OK) {
        setOpenSnackbar(true);
        setSnackbarMessage(t("Order completed"));
        await fetchOrderListData();
      } else {
        setDialogOpen(true);
        setDialogMessage(response.message);
      }
    } catch (e) {
      setDialogOpen(true);
      setDialogMessage(t(SERVER_ERROR_MESSAGE));
    } finally {
      setLoading(false);
      setOpenCancelPopup(false);
    }
  };





  return (
    <>
      <Box sx={{ mt: 5 }}>
        <Card sx={{ padding: 2, marginBottom: 2, borderRadius: "16px", boxShadow: "inherit", border: "1px solid", borderColor: "#e6ebf1" }}>
          <Stack direction={"row"} justifyContent={"space-between"} gap={2}>
            <Stack direction={"row"} gap={2}>
              <BasicDropDown
                sx={{ width: 150 }}
                label={t("Status")}
                value={statusFilter}
                items={[
                  { label: "All", value: "all" },
                  { label: "Pending", value: "pending" },
                  { label: "Cancelled", value: "cancelled" },
                  { label: "Confirmed", value: "confirmed" },
                  { label: "Completed", value: "completed" },
                ]}
                onChange={(e) => {
                  setPage(0);
                  setStatusFilter(e.target.value);
                }}
              />
            </Stack>
            
            <Button
                variant="contained"
                size="small"
                sx={{ width: "fit-content", borderRadius: "10px" }}
                onClick={() => {
                    setOpenCreateOrderForm(true);
                }}
            >
                <AddIcon sx={{ width: 20, height: 20, marginRight: 1 }} />
                {t("Create order")}
            </Button>
          </Stack>
        </Card>
        <TableContainer component={Paper} sx={{ borderRadius: "16px" }}>
          <Table sx={{ minWidth: 700 }} aria-label="customized table">
            <EnhancedTableHead
              headCells={headCells}
              order={order}
              orderBy={orderBy}
              onRequestSort={handleRequestSort}
              hasAction={isAdmin}
            ></EnhancedTableHead>
            <TableBody>
              {displayData.length > 0 ? (
                displayData.map((row) => (
                  <StyledTableRow key={row.id}>
                    <StyledTableCell>{row.id}</StyledTableCell>
                    <StyledTableCell>
                      <Avatar
                          src={row.oaCustomer.avatar}
                          alt={row.oaCustomer.displayName}
                          sx={{ width: 24, height: 24, marginRight: 1 }}
                        />
                      {row.oaCustomer.displayName}
                    </StyledTableCell>
                    <StyledTableCell>{row.customerName}</StyledTableCell>
                    <StyledTableCell>{row.customerPhone}</StyledTableCell>
                    <StyledTableCell>{row.customerAddress}</StyledTableCell>
                    <StyledTableCell>
                      <OrderItems items={row.items}/>
                    </StyledTableCell>
                    <StyledTableCell>
                        {row.totalPrice}
                    </StyledTableCell>
                    <StyledTableCell>
                      <OrderStatus status={row.status}/>
                    </StyledTableCell>
                    <StyledTableCell sx={{ width: 155 }}>
                        {row.status === 'pending' && <Tooltip title={t("Send confirm message to customer zalo")}>
                          <IconButton
                            color="primary"
                            aria-label="send-confirm-message"
                            onClick={() => {
                              setOpenSendConfirmOrderMessageForm(true);
                              setSelectedId(row.id);
                            }}
                          >
                            <SendIcon />
                          </IconButton>
                        </Tooltip>}
                        {['pending'].includes(row.status) &&<Tooltip title={t("Cancel order")}>
                          <IconButton
                            color="error"
                            aria-label="cancel-order"
                            onClick={() => {
                              setOpenCancelPopup(true);
                              setSelectedId(row.id);
                            }}
                          >
                            <CloseIcon />
                          </IconButton>
                        </Tooltip>}
                        {['cancelled'].includes(row.status) &&<Tooltip title={t("Delete order")}>
                          <IconButton
                            color="error"
                            aria-label="delete-order"
                            onClick={() => {
                              setOpenDeletePopup(true);
                              setSelectedId(row.id);
                            }}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>}

                        {['confirmed'].includes(row.status) &&<Tooltip title={t("Process order")}>
                          <IconButton
                            color="primary"
                            aria-label="process-order"
                            onClick={() => {
                              setOpenProcessPopup(true);
                              setSelectedId(row.id);
                            }}
                          >
                            <CallMadeIcon />
                          </IconButton>
                        </Tooltip>}

                        {['processing'].includes(row.status) &&<Tooltip title={t("Complete order")}>
                          <IconButton
                            color="primary"
                            aria-label="complete-order"
                            onClick={() => {
                              setOpenCompletePopup(true);
                              setSelectedId(row.id);
                            }}
                          >
                            <DoneIcon />
                          </IconButton>
                        </Tooltip>}

                        
                        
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
                  colSpan={9}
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

        <CreateOrderForm
          open={openCreateOrderForm}
          onClose={() => {
            setOpenCreateOrderForm(false);
          }}
          orgId={orgId}
          fetchOrderListData={fetchOrderListData}
          orders={orders}
        />


        <SendConfirmOrderForm
          open={openSendConfirmOrderMessageForm}
          onClose={() => {
            setOpenSendConfirmOrderMessageForm(false);
          }}
          orderId={selectedId}
        />

        
        <BasicDeletePopupForm
          title={t("Delete Order")}
          open={openDeletePopup}
          onClose={() => {
            setOpenDeletePopup(false);
          }}
          handleSubmit={() => {
            handleDeleteOrder(selectedId);
          }}
        >
          {t("Are you sure want to remove this order, this action can not be undo ?")}
        </BasicDeletePopupForm>


        <BasicDeletePopupForm
          title={t("Cancel Order")}
          open={openCancelPopup}
          onClose={() => {
            setOpenCancelPopup(false);
          }}
          handleSubmit={() => {
            handleCancelOrder(selectedId);
          }}
        >
          {t("Are you sure want to cancel this order, this action can not be undo ?")}
        </BasicDeletePopupForm>


        <BasicConfirmForm
          title={t("Process Order")}
          open={openProcessPopup}
          onClose={() => {
            setOpenProcessPopup(false);
          }}
          handleConfirm={() => {
            handleProcessOrder(selectedId);
            setOpenProcessPopup(false);
          }}
        >
          {t("Are you sure want to process this order, this action can not be undo ?")}
        </BasicConfirmForm>
        

        <BasicConfirmForm
          title={t("Complete Order")}
          open={openCompletePopup}
          onClose={() => {
            setOpenCompletePopup(false);
          }}
          handleConfirm={() => {
            handleCompleteOrder(selectedId);
            setOpenCompletePopup(false);
          }}
        >
          {t("Are you sure want to complete this order, this action can not be undo ?")}
        </BasicConfirmForm>


        



        <BasicBackdrop open={loading} />
        <ErrorDialog
          open={dialogOpen}
          onClose={() => {
            setDialogOpen(false);
          }}
          message={dialogMessage}
        />
        <BasicSnackbar open={openSnackbar} onClose={handleCloseSnackbar} message={snackbarMessage} />
      </Box>
    </>
  );
}
