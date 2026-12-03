import BasicDropDown from "@/components/BasicDropDown";
import { BasicStatus } from "@/components/BasicStatus";
import { EnhancedTableHead, NoData, StyledTableCell, StyledTableContainer, StyledTableRow } from "@/components/Table";
import TablePaginationActions from "@/components/TablePaginationActions";
import OrgPageHeader from "@/components/cards/OrgPageHeader";
import BasicBackdrop from "@/components/core/BasicBackdrop";
import BasicConfirmForm from "@/components/core/BasicConfirmForm";
import BasicDeletePopupForm from "@/components/core/BasicDeletePopupForm";
import BasicSnackbar from "@/components/core/BasicSnackbar";
import ErrorDialog from "@/components/core/ErrorDialog";
import BasicDialog from "@/components/dialog";
import { RESPONSE_STATUS_OK, SERVER_ERROR_MESSAGE } from "@/js/Constant";
import apiClient from "@/js/core/ApiClient";
import { useTableAction } from "@/utils/pagination";
import { Check, Delete, Remove } from "@mui/icons-material";
import { Button, Typography, Box, Stack, IconButton, Card } from "@mui/material";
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
import { useState, useEffect, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router";

const headCells = [
  {
    id: "name",
    label: "Organization Name"
  },
  {
    id: "description",
    label: "Description"
  },
  {
    id: "category",
    label: "Category"
  },
  {
    id: "status",
    label: "Status"
  }
];

const mockRows = [
  {
    id: 1,
    role: "admin",
    status: "active",
    org: {
      id: 1,
      name: "a",
      description: "bsss",
      category: "c",
      status: "active",
      data: {},
      createdAt: "2024-12-10T14:20:53.955Z",
      updatedAt: "2024-12-11T16:20:07.000Z"
    },
    data: 123,
    created_at: "2024-12-10T15:04:10.578Z",
    updated_at: "2024-12-11T16:19:59.880Z"
  },
  {
    id: 2,
    role: "admin",
    status: "active",
    org: {
      id: 1,
      name: "zx",
      description: "cccasc",
      category: "rfasd",
      status: "active",
      data: {},
      createdAt: "2024-12-10T14:20:53.955Z",
      updatedAt: "2024-12-11T16:20:07.000Z"
    },
    data: 123,
    created_at: "2024-12-10T15:04:10.578Z",
    updated_at: "2024-12-11T16:19:59.880Z"
  }
];

const createData = (id, name, description, category, status) => ({ id, name, description, category, status });

export default function MyInvitation() {
  const theme = useTheme();
  const { t } = useTranslation();
  const [confirm, setConfirm] = useState({
    orgId: "",
    value: ""
  });
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [order, setOrder] = useState("asc");
  const [orderBy, setOrderBy] = useState("name");
  const [statusFilter, setStatusFilter] = useState("pending");
  const [invitations, setInvitations] = useState([]);
  const { user } = useSelector((state) => state.auth);
  const { params } = useParams();
  const navigate = useNavigate();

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
  const {
    handleChangePage,
    handleChangeRowsPerPage,
    descendingComparator,
    getComparator,
    emptyRows,
    page,
    rowsPerPage,
    visibleRows,
    setPage
  } = useTableAction(invitations, order, orderBy);

  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const onCloseConfirmDialog = () => {
    setConfirm({
      orgId: "",
      value: null
    });
  };

  const getData = async () => {
    const response = await apiClient.get(`/users/invites?status=${statusFilter}`);
    if (response.code === RESPONSE_STATUS_OK) {
      const invitation = response.data;
      setInvitations(
        invitation &&
          invitation.map((invitation) =>
            createData(
              invitation?.org.id,
              invitation?.org.name,
              invitation?.org.description,
              invitation?.org.category,
              invitation?.org.status
            )
          )
      );
      setLoading(false);
    } else {
      // navigate("/500");
    }
  };

  const confirmInvitation = async (confirm) => {
    setLoading(true);
    const input = {
      orgId: confirm.orgId,
      userId: user.id,
      confirm: confirm.value
    };
    try {
      const response = await apiClient.post(`/orgs/roles/confirm`, input);
      if (response.code === RESPONSE_STATUS_OK) {
        setOpenSnackbar(true);
        setSnackbarMessage(t("Confirm successfully"));
        if (confirm.value === "join") {
          navigate("/orgs");
        } else {
          await getData();
        }
        onCloseConfirmDialog();
      } else {
        setDialogOpen(true);
        setDialogMessage(t(response.message));
      }
    } catch (e) {
      setDialogOpen(true);
      setDialogMessage(t(SERVER_ERROR_MESSAGE));
    } finally {
      setLoading(false);
      onCloseConfirmDialog();
    }
  };

  useEffect(() => {
    setLoading(true);
    getData();
  }, [statusFilter]);

  return (
    <>
      <OrgPageHeader title={t("My Invitations")} subTitle={t("Place you can manage your invitations")}></OrgPageHeader>
      <Card
        sx={{
          padding: 2,
          marginBottom: 2,
          mt: "80px",
          boxShadow: "inherit",
          border: "1px solid",
          borderColor: "#e6ebf1",
          borderRadius: "16px"
        }}
      >
        <Stack direction={"row"} justifyContent={"space-between"} gap={2}>
          <Stack direction={"row"} gap={2}>
            <BasicDropDown
              sx={{ width: 150 }}
              label={t("Status")}
              value={statusFilter}
              items={[
                { label: "Pending", value: "pending" },
                { label: "Deactive", value: "deactive" },
                { label: "Denied", value: "denied" }
              ]}
              onChange={(e) => {
                setPage(0);
                setStatusFilter(e.target.value);
              }}
            />
          </Stack>
        </Stack>
      </Card>
      <StyledTableContainer component={Paper} sx={{ boxShadow: "inherit", border: "1px solid", borderColor: "#e6ebf1" }}>
        <Table sx={{ minWidth: 700 }} aria-label="customized table">
          <EnhancedTableHead
            headCells={headCells}
            order={order}
            orderBy={orderBy}
            onRequestSort={handleRequestSort}
            hasAction
          ></EnhancedTableHead>
          <TableBody>
            {emptyRows > 0 && (
              <StyledTableRow
                style={{
                  height: 53 * emptyRows
                }}
              >
                <StyledTableCell colSpan={6} />
              </StyledTableRow>
            )}
            {visibleRows.length > 0 ? (
              visibleRows.map((row) => (
                <StyledTableRow key={`invitation_${row.id}`}>
                  <StyledTableCell>{row.name}</StyledTableCell>
                  <StyledTableCell>{row.description}</StyledTableCell>
                  <StyledTableCell>{row.category}</StyledTableCell>
                  <StyledTableCell>
                    <BasicStatus status={row.status}></BasicStatus>
                  </StyledTableCell>
                  <StyledTableCell>
                    <IconButton
                      onClick={() =>
                        setConfirm({
                          value: "join",
                          orgId: row.id
                        })
                      }
                      sx={{ color: theme.palette.primary["light"] }}
                    >
                      <Check></Check>
                    </IconButton>
                    <IconButton
                      onClick={() =>
                        setConfirm({
                          value: "reject",
                          orgId: row.id
                        })
                      }
                      sx={{ color: theme.palette.primary["light"] }}
                    >
                      <Remove></Remove>
                    </IconButton>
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
                count={visibleRows.length}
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
      <BasicDeletePopupForm
        title={t("Confirm Delete")}
        open={confirm.value === "reject"}
        onClose={onCloseConfirmDialog}
        handleSubmit={() => confirmInvitation(confirm)}
      >
        {t("Are you sure to delete this invitation?")}
      </BasicDeletePopupForm>
      <BasicConfirmForm
        title={t("Confirm Invitation")}
        open={confirm.value === "join"}
        onClose={onCloseConfirmDialog}
        handleConfirm={() => confirmInvitation(confirm)}
      >
        {t("Are you sure to accept this invitation?")}
      </BasicConfirmForm>
      <BasicBackdrop open={loading} />
      <ErrorDialog open={dialogOpen} onClose={handleCloseDialog} message={dialogMessage} />
      <BasicSnackbar theme={"success"} open={openSnackbar} onClose={handleCloseSnackbar} message={snackbarMessage} />
    </>
  );
}
