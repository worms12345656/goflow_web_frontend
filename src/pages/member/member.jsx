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
import { Button, Card, Grid, IconButton, Stack, Tooltip } from "@mui/material";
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
import InviteMemberForm from "./form/inviteMemberForm";
import CloseIcon from "@mui/icons-material/Close";
import EditIcon from "@mui/icons-material/Edit";
import Chip from "@mui/material/Chip";
import { useDispatch, useSelector } from "react-redux";
import { RESPONSE_STATUS_OK, SERVER_ERROR_MESSAGE } from "@/js/Constant";
import BasicBackdrop from "@/components/core/BasicBackdrop";
import ErrorDialog from "@/components/core/ErrorDialog";
import BasicSnackbar from "@/components/core/BasicSnackbar";
import InviteRole from "./form/inviteRole";
import BasicDropDown from "@/components/BasicDropDown";
import { convertDate } from "@/utils/datetime";

const headCells = [
  {
    id: "name",
    label: "Name"
  },
  {
    id: "email",
    label: "Email"
  },
  {
    id: "phone",
    label: "Phone"
  },
  {
    id: "role",
    label: "Role"
  },
  {
    id: "status",
    label: "Status"
  },
  {
    id: "update_at",
    label: "Updated at"
  }
];

const mockRows = [
  {
    id: 1,
    role: "admin",
    status: "active",
    user: {
      id: 1,
      name: "minh",
      email: "tester@gmail.com",
      phone: "0944297617",
      address: "hanoi",
      frontIdCard: null,
      backIdCard: null,
      paymentData: null
    },
    created_at: "2024-12-10T15:04:10.578Z",
    updated_at: "2024-12-11T16:19:59.880Z"
  }
  // {
  //   id: 7,
  //   role: "default",
  //   status: "pending",
  //   user: {
  //     id: 2,
  //     name: "minh",
  //     email: "ndaminh2002@gmail.com",
  //     phone: null,
  //     address: "",
  //     frontIdCard: null,
  //     backIdCard: null,
  //     paymentData: null
  //   },
  //   created_at: "2024-12-11T12:52:53.854Z",
  //   updated_at: "2024-12-11T12:52:53.854Z"
  // }
];

const MemberOverview = ({ members }) => {
  const { t } = useTranslation();

  const totalMembers = members.length;
  const totalPendingInvitations = members.filter((member) => member.status === "pending").length;
  const totalSaleMembers = members.filter((member) => member.role === "member" && member.status === "active").length;
  // const totalMember = useAppSelector(({ totalMember }) => {
  //   return totalMember;
  // });

  // const totalMembers =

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
          <NumberCard title={t("Total members")} count={totalMembers} />
        </Grid>
        <Grid item xs={12} sm={12} md={4} lg={4}>
          <NumberCard title={t("Total pending invitations")} count={totalPendingInvitations} />
        </Grid>
        <Grid item xs={12} sm={12} md={4} lg={4}>
          <NumberCard title={t("Total sale members")} count={totalSaleMembers} />
        </Grid>
      </Grid>
    </>
  );
};

export const MemberStatus = ({ status }) => {
  const { t } = useTranslation();
  if (status === "active") {
    return <Chip label={t("Active")} color={"success"} />;
  } else if (status === "pending") {
    return <Chip label={t("Pending")} color={"warning"} />;
  } else if (status === "deactive") {
    return <Chip label={t("Deactive")} color={"error"} />;
  } else if (status === "denied") {
    return <Chip label={t("Denied")} color={"error"} />;
  }
  return <Chip label={t("Undefined")} color={"info"} />;
};

export const MemberRole = ({ role }) => {
  const { t } = useTranslation();
  if (role === "admin") {
    return <Chip label={t("Admin")} color={"success"} />;
  } else if (role === "member") {
    return <Chip label={t("Member")} color={"warning"} />;
  }
  return <Chip label={t("Undefined")} color={"secondary"} />;
};

const createData = (id, name, email, phone, role, status, update_at) => ({ id, name, email, phone, role, status, update_at });

export default function Member() {
  const theme = useTheme();
  const { t } = useTranslation();
  const [filter, setFilter] = useState("");
  const [openDialog, setOpenDialog] = useState(false);
  const [openDialogInviteRole, setOpenDialogInviteRole] = useState(false);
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
  const [members, setMembers] = useState([]);
  const { user } = useSelector((state) => state.auth);
  const { orgRole } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const { handleChangePage, handleChangeRowsPerPage, getComparator, page, emptyRows, rowsPerPage, visibleRows, countData, setPage } =
    useTableAction(
      members
        .map((members) =>
          createData(
            members.id,
            members.user?.name,
            members.user?.email,
            members.user?.phone,
            members?.role,
            members?.status,
            members?.updated_at
          )
        )
        .filter((item) => (roleFilter !== "all" ? item.role === roleFilter : true))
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

  const fetchMemberListData = async () => {
    const response = await apiClient.get(`/orgs/members?orgId=${orgId}`);
    if (response.code === RESPONSE_STATUS_OK) {
      setMembers(response.data.members);
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchMemberListData();
  }, [orgId]);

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

  const [openInviteMemberForm, setOpenInviteMemberForm] = useState(false);
  const [openDeletePopup, setOpenDeletePopup] = useState(false);

  // TODO: table, filter by status, and role, sort, click, hover. Find by name
  // TODO: check data from api

  const handleDeleteMember = async (userId) => {
    const input = {
      userId,
      orgId: Number(orgId)
    };
    console.log(input);
    setLoading(true);
    try {
      const response = await apiClient.post("/orgs/roles/kick-member", input);
      setLoading(false);
      if (response.code === RESPONSE_STATUS_OK) {
        setOpenSnackbar(true);
        setSnackbarMessage(t("Kick member success"));
        await fetchMemberListData();
        setOpenDeletePopup(false);
      } else {
        setDialogOpen(true);
        setDialogMessage(response.message);
      }
    } catch (e) {
      setDialogOpen(true);
      setDialogMessage(t(SERVER_ERROR_MESSAGE));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <OrgPageHeader title={t("Members")} subTitle={t("Ask your members to join our group and manage together")} />
      <MemberOverview members={members || []} />
      <Box sx={{ mt: 5 }}>
        <Card sx={{ padding: 2, marginBottom: 2, borderRadius: "16px", boxShadow: "inherit", border: "1px solid", borderColor: "#e6ebf1" }}>
          <Stack direction={"row"} justifyContent={"space-between"} gap={2}>
            <Stack direction={"row"} gap={2}>
              <BasicDropDown
                sx={{ width: 150 }}
                label={t("Role")}
                value={roleFilter}
                items={[
                  { label: "All", value: "all" },
                  { label: "Admin", value: "admin" },
                  { label: "Member", value: "member" }
                ]}
                onChange={(e) => {
                  setPage(0);
                  setRoleFilter(e.target.value);
                }}
              />
              <BasicDropDown
                sx={{ width: 150 }}
                label={t("Status")}
                value={statusFilter}
                items={[
                  { label: "All", value: "all" },
                  { label: "Active", value: "active" },
                  { label: "Pending", value: "pending" }
                ]}
                onChange={(e) => {
                  setPage(0);
                  setStatusFilter(e.target.value);
                }}
              />
            </Stack>
            {isAdmin && (
              <Button
                variant="contained"
                size="small"
                sx={{ width: "fit-content", borderRadius: "10px" }}
                onClick={() => {
                  setOpenInviteMemberForm(true);
                }}
              >
                <PersonAdd sx={{ width: 20, height: 20, marginRight: 1 }} />
                {t("Add Member")}
              </Button>
            )}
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
                    <StyledTableCell>{row.name}</StyledTableCell>
                    <StyledTableCell>{row.email}</StyledTableCell>
                    <StyledTableCell>{row.phone}</StyledTableCell>
                    <StyledTableCell>
                      <MemberRole role={row?.role} />
                    </StyledTableCell>
                    <StyledTableCell>
                      <MemberStatus status={row?.status} />
                    </StyledTableCell>
                    <StyledTableCell>{convertDate(row?.update_at)}</StyledTableCell>
                    {isAdmin && (
                      <StyledTableCell sx={{ width: 155 }}>
                        <Tooltip title={t("Edit role")}>
                          <IconButton
                            color="info"
                            aria-label="edit-role"
                            onClick={() => {
                              setOpenDialogInviteRole(true);
                              setSelectedId(row.id);
                            }}
                          >
                            <EditIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title={t("Remove member")}>
                          <IconButton
                            color="error"
                            aria-label="remove-member"
                            onClick={() => {
                              setOpenDeletePopup(true);
                              setSelectedId(row.id);
                            }}
                          >
                            <CloseIcon />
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

        <InviteMemberForm
          open={openInviteMemberForm}
          onClose={() => {
            setOpenInviteMemberForm(false);
          }}
          orgId={orgId}
          fetchMemberListData={fetchMemberListData}
          members={members}
        />

        <InviteRole
          open={openDialogInviteRole}
          onClose={() => {
            setOpenDialogInviteRole(false);
          }}
          fetchMemberListData={fetchMemberListData}
          orgId={orgId}
          userId={selectedId}
        />

        <BasicDeletePopupForm
          title={t("Delete Member")}
          open={openDeletePopup}
          onClose={() => {
            setOpenDeletePopup(false);
          }}
          handleSubmit={() => {
            handleDeleteMember(selectedId);
          }}
        >
          {t("Are you sure want to remove this member, this action can not be undo ?")}
        </BasicDeletePopupForm>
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
