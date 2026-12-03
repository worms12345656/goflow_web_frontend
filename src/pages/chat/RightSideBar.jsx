// src/components/RightSidebar.tsx
import React, { useEffect, useState } from "react";
import {
  Box,
  List,
  ListItem,
  ListItemText,
  Typography,
  Divider,
  Stack,
  Avatar,
  Button,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Grid,
  IconButton,
  Tooltip
} from "@mui/material";
import { Label, Information } from "@/components/information/information";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import apiClient from "@/js/core/ApiClient";
import { RESPONSE_STATUS_OK } from "@/js/Constant";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import CreateOrderForm from "../sales/form/createOrderForm";
import SendIcon from "@mui/icons-material/Send";
import { OrderStatus } from "../sales/order";
import CloseIcon from "@mui/icons-material/Close";
import BasicDeletePopupForm from "@/components/core/BasicDeletePopupForm";
import DeleteIcon from "@mui/icons-material/Delete";
import BasicConfirmForm from "@/components/core/BasicConfirmForm";
import CallMadeIcon from "@mui/icons-material/CallMade";
import DoneIcon from "@mui/icons-material/Done";
import UpdateOACustomerInfo from "../customer/form/UpdateOACustomerInfo";
import SendConfirmOrderForm from "../sales/form/sendConfirmOrderForm";
import { KeyboardArrowDown, KeyboardArrowUp } from "@mui/icons-material";

const RightSidebar = ({ customer }) => {
  const { t } = useTranslation();

  const { oa } = useSelector((state) => state.oa);
  const [orders, setOrders] = useState([]);
  const [selectedId, setSelectedId] = useState();

  const [loading, setLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [openDetail, setOpenDetail] = useState(true);

  const [isSentRequestInformation, setIsSentRequestInformation] = useState(false);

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

  const [openDeletePopup, setOpenDeletePopup] = useState(false);
  const [openCancelPopup, setOpenCancelPopup] = useState(false);
  const [openProcessPopup, setOpenProcessPopup] = useState(false);
  const [openCompletePopup, setOpenCompletePopup] = useState(false);

  const [openCreateOrderForm, setOpenCreateOrderForm] = useState(false);
  const [openUpdateInfo, setOpenUpdateInfo] = useState(false);
  const [openSendConfirmOrderMessageForm, setOpenSendConfirmOrderMessageForm] = useState(false);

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

  const handleRequestCustomerInformation = async () => {
    if (!oa || !customer) return;
    const data = {
      oaCustomerId: customer?.id,
      oaId: oa?.id
    };
    setLoading(true);
    try {
      const response = await apiClient.post("/oas/messages/send-request-info-message", data);
      setLoading(false);
      if (response.code === RESPONSE_STATUS_OK) {
        setOpenSnackbar(true);
        setSnackbarMessage(t("Request info sent"));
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
      setIsSentRequestInformation(true);
    }
  };

  const fetchOrderListData = async () => {
    const response = await apiClient.get(`/orders/list-of-customer?oaId=${oa?.id}&oaCustomerId=${customer?.id}`);
    if (response.code === RESPONSE_STATUS_OK) {
      setOrders(response.data.orders);
    }
  };

  useEffect(() => {
    oa && customer && fetchOrderListData();
  }, [oa, customer]);

  // console.log("orders", orders);

  return (
    <>
      <Stack
        sx={{
          width: "30%",
          // height: '100vh',
          backgroundColor: "#fafafa",
          borderLeft: "1px solid #ddd",
          p: 2,
          gap: 2
        }}
      >
        {/* Avatar */}
        <Stack direction={"row"} sx={{ gap: 1 }} alignItems={"center"}>
          <Avatar
            className="user-avatar"
            src={customer ? customer.avatar : ""}
            style={{
              width: "28px",
              height: "28px"
            }}
            alt="Avatar"
          ></Avatar>
          <Typography sx={{ fontWeight: "700" }}>{customer?.displayName}</Typography>
        </Stack>

        <Divider />
        {/* Basic information */}
        <Stack direction={"row"} onClick={() => setOpenDetail(!openDetail)} justifyContent={"space-between"}>
          <Typography variant="h5">{t("Customer information")}</Typography>
          {openDetail ? <KeyboardArrowUp></KeyboardArrowUp> : <KeyboardArrowDown></KeyboardArrowDown>}
        </Stack>
        {openDetail && (
          <>
            <Stack direction={"row"} gap={2} justifyContent={"space-between"}>
              <Label sx={{ fontSize: 14, width: "90px" }} label={`${t("Address")}:`}></Label>
              <Information sx={{ fontSize: 14, textAlign: "right" }}>
                {customer?.sharedInfo.address &&
                  `${customer?.sharedInfo.address},${customer?.sharedInfo.district},${customer?.sharedInfo.city}`}
              </Information>
            </Stack>
            <Stack direction={"row"} gap={2} justifyContent={"space-between"}>
              <Label sx={{ fontSize: 14, width: "90px" }} label={`${t("City")}:`}></Label>
              <Information sx={{ fontSize: 14, textAlign: "right" }}>{customer?.sharedInfo?.city}</Information>
            </Stack>
            <Stack direction={"row"} gap={2} justifyContent={"space-between"}>
              <Label sx={{ fontSize: 14, width: "90px" }} label={`${t("District")}:`}></Label>
              <Information sx={{ fontSize: 14, textAlign: "right" }}>{customer?.sharedInfo?.district}</Information>
            </Stack>
            <Stack direction={"row"} gap={2} justifyContent={"space-between"}>
              <Label sx={{ fontSize: 14, width: "90px" }} label={`${t("Phone")}:`}></Label>
              <Information sx={{ fontSize: 14, textAlign: "right" }}>{customer?.sharedInfo?.phone}</Information>
            </Stack>
            <Stack direction={"row"} gap={2} justifyContent={"space-between"}>
              <Label sx={{ fontSize: 14, width: "90px" }} label={`${t("Dob")}:`}></Label>
              <Information sx={{ fontSize: 14, textAlign: "right" }}>{customer?.sharedInfo?.user_dob}</Information>
            </Stack>

            <Stack direction={"column"} gap={2} justifyContent={"center"}>
              <Button
                variant="contained"
                onClick={handleRequestCustomerInformation}
                // disabled={isSentRequestInformation}
              >
                {t("Request information")}
              </Button>
              <Button
                variant="contained"
                onClick={() => {
                  setOpenUpdateInfo(true);
                }}
              >
                {t("Update information")}{" "}
              </Button>
            </Stack>
          </>
        )}

        <Divider />

        <Stack gap={2} sx={{ overflow: "auto", height: "calc(100vh - 235px)", "::-webkit-scrollbar": { display: "none" } }}>
          <Typography variant="h5">{t("Customer orders")}</Typography>

          <Stack direction={"column"} gap={2} justifyContent={"center"}>
            <Button
              variant="contained"
              onClick={() => {
                setOpenCreateOrderForm(true);
              }}
            >
              {t("Create order")}
            </Button>
            {orders.map((order) => (
              <Accordion key={order.id}>
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon />}
                  aria-controls={`order-content-${order.id}`}
                  id={`order-header-${order.id}`}
                >
                  <Stack direction={"row"} gap={2} sx={{ alignItems: "center" }}>
                    <Typography>
                      {t(`Order ID`)} {order.id}
                    </Typography>
                    <OrderStatus status={order.status} />
                  </Stack>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid container direction="column" gap={1}>
                    <Grid container>
                      <Grid item xs={4}>
                        <Typography variant="body2" fontWeight="bold">
                          {t("Name")}:
                        </Typography>
                      </Grid>
                      <Grid item xs={8}>
                        <Typography variant="body2">{order.customerName}</Typography>
                      </Grid>
                    </Grid>
                    <Grid container>
                      <Grid item xs={4}>
                        <Typography variant="body2" fontWeight="bold">
                          {t("Phone")}:
                        </Typography>
                      </Grid>
                      <Grid item xs={8}>
                        <Typography variant="body2">{order.customerPhone}</Typography>
                      </Grid>
                    </Grid>
                    <Grid container>
                      <Grid item xs={4}>
                        <Typography variant="body2" fontWeight="bold">
                          {t("Address")}:
                        </Typography>
                      </Grid>
                      <Grid item xs={8}>
                        <Typography variant="body2">{order.customerAddress}</Typography>
                      </Grid>
                    </Grid>
                    <Grid container>
                      <Grid item xs={4}>
                        <Typography variant="body2" fontWeight="bold">
                          {t("Total price")}:
                        </Typography>
                      </Grid>
                      <Grid item xs={8}>
                        <Typography variant="body2">{order.totalPrice}</Typography>
                      </Grid>
                    </Grid>
                    <Grid container sx={{ mt: 1 }}>
                      <Grid item xs={4}>
                        <Typography variant="body2" fontWeight="bold">
                          {t("Status")}:
                        </Typography>
                      </Grid>
                      <Grid item xs={8}>
                        <OrderStatus status={order.status} />
                        {/* <Typography variant="body2">{t(order.status)}</Typography> */}
                      </Grid>
                    </Grid>
                    <Grid container sx={{ mt: 2 }}>
                      <Grid item xs={4}>
                        <Typography variant="body2" fontWeight="bold">
                          {t("Actions")}:
                        </Typography>
                      </Grid>
                      <Grid item xs={8}>
                        {["pending"].includes(order.status) && (
                          <Tooltip title={t("Cancel order")} sx={{ mt: -1 }}>
                            <IconButton
                              color="error"
                              aria-label="cancel-order"
                              onClick={() => {
                                setOpenCancelPopup(true);
                                setSelectedId(order.id);
                              }}
                            >
                              <CloseIcon />
                            </IconButton>
                          </Tooltip>
                        )}
                        {["cancelled"].includes(order.status) && (
                          <Tooltip title={t("Delete order")} sx={{ mt: -1 }}>
                            <IconButton
                              color="error"
                              aria-label="delete-order"
                              onClick={() => {
                                setOpenDeletePopup(true);
                                setSelectedId(order.id);
                              }}
                            >
                              <DeleteIcon />
                            </IconButton>
                          </Tooltip>
                        )}
                        {order.status === "pending" && (
                          <Tooltip title={t("Send confirm message to customer zalo")} sx={{ mt: -1 }}>
                            <IconButton
                              color="primary"
                              aria-label="send-confirm-message"
                              onClick={() => {
                                setSelectedId(order.id);
                                setOpenSendConfirmOrderMessageForm(true);
                              }}
                            >
                              <SendIcon />
                            </IconButton>
                          </Tooltip>
                        )}
                        {["confirmed"].includes(order.status) && (
                          <Tooltip title={t("Process order")}>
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
                          </Tooltip>
                        )}

                        {["processing"].includes(order.status) && (
                          <Tooltip title={t("Complete order")}>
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
                          </Tooltip>
                        )}
                      </Grid>
                    </Grid>
                  </Grid>
                </AccordionDetails>
              </Accordion>
            ))}
          </Stack>
        </Stack>
      </Stack>

      <UpdateOACustomerInfo
        customerOA={customer}
        open={openUpdateInfo}
        onClose={() => setOpenUpdateInfo(false)}
        fetchOACustomerListData={() => {}}
        oa={oa}
      />

      <CreateOrderForm
        open={openCreateOrderForm}
        onClose={() => {
          setOpenCreateOrderForm(false);
        }}
        fetchOrderListData={fetchOrderListData}
        orders={orders}
        customer={customer}
        key={customer?.id}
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
    </>
  );
};

export default RightSidebar;
