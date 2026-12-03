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

const headCells = [
  {
    id: "id",
    label: "Product ID"
  },
  {
    id: 'name',
    label: "Product Name"
  },
  {
    id: "sku",
    label: "Product Sku"
  },
  {
    id: "price",
    label: "Price"
  },
  {
    id: "stock",
    label: "Stock"
  },
  {
    id: "domain",
    label: "Domain"
  },
  {
    id: "category",
    label: "Product Category"
  },
  
];



export const ProductCategory = ({ category }) => {
  const { t } = useTranslation();
  return <Chip label={t(category)} color={"success"} variant="outlined"/>;
};

export const ProductDomain = ({ domain }) => {
  const { t } = useTranslation();
  return <Chip label={t(domain)} color={"success"} variant="outlined"/>;
};



const createData = (id, name, sku, price, stock, category, status) => ({ id, name, sku, price, stock, category, status });

export default function Product() {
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
  const [products, setProducts] = useState([]);
  const { user } = useSelector((state) => state.auth);
  const { orgRole } = useSelector((state) => state.auth);
  const { oa } = useSelector((state) => state.oa);
  
  const [categories, setCategories] = useState({});
  const [domainFilter, setDomainFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [subcategoryFilter, setSubcategoryFilter] = useState("all");

  const handleDomainChange = (value) => {
    setDomainFilter(value);
    setCategoryFilter("all");
    setSubcategoryFilter("all");
  };

  const handleCategoryChange = (value) => {
    setCategoryFilter(value);
    setSubcategoryFilter("all");
  };

  const dispatch = useDispatch();

  const { handleChangePage, handleChangeRowsPerPage, getComparator, page, emptyRows, rowsPerPage, visibleRows, countData, setPage } =
    useTableAction(
      products
        .map((product) =>
            product
        )
        .filter((item) => 
            domainFilter !== "all" ? item.domain === domainFilter : true
        )
        .filter((item) => 
            categoryFilter !== "all" ? item.category === categoryFilter : true
        )
        .filter((item) => 
            subcategoryFilter !== "all" ? item.subcategory === subcategoryFilter : true
        ),
      order,
      orderBy
    );

  const displayData = visibleRows;

  const handleRequestSort = (event, property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const fetchProductCategoriesData = async () => {
    const response = await apiClient.get(`/products/categories`);
    if (response.code === RESPONSE_STATUS_OK) {
      setCategories(response.data.categories);
    }
  };
  const fetchProductListData = async () => {
    const response = await apiClient.get(`/products/list?oaId=${oa?.id}`);
    if (response.code === RESPONSE_STATUS_OK) {
      setProducts(response.data.products);
    }
  };

  useEffect(() => {
    oa && fetchProductListData();
    fetchProductCategoriesData();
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

  const [openCreateProductForm, setOpenCreateProductForm] = useState(false);
  const [openDeletePopup, setOpenDeletePopup] = useState(false);
  
  
  const handleDeleteProduct = async (productId) => {
    const data = {
      productId: productId,
      oaId: oa?.id
    };
    setLoading(true);
    try {
      const response = await apiClient.post("/products/delete", data);
      setLoading(false);
      if (response.code === RESPONSE_STATUS_OK) {
        setOpenSnackbar(true);
        setSnackbarMessage(t("Product deleted"));
        await fetchProductListData();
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
      <Box sx={{ mt: 5 }}>
        <Card sx={{ padding: 2, marginBottom: 2, borderRadius: "16px", boxShadow: "inherit", border: "1px solid", borderColor: "#e6ebf1" }}>
          <Stack direction={"row"} justifyContent={"space-between"} gap={2}>
          <Stack direction={"row"} gap={2}>
                {/* Domain Dropdown */}
                <BasicDropDown
                    sx={{ width: 150 }}
                    label="Domain"
                    value={domainFilter}
                    items={[
                    { label: "All", value: "all" },
                    ...Object.keys(categories).map((domain) => ({
                        label: domain,
                        value: domain
                    }))
                    ]}
                    onChange={(e) => {
                    handleDomainChange(e.target.value);
                    }}
                />

                {/* Category Dropdown */}
                <BasicDropDown
                    sx={{ width: 150 }}
                    label="Category"
                    value={categoryFilter}
                    items={[
                    { label: "All", value: "all" },
                    ...(domainFilter !== "all"
                        ? Object.keys(categories[domainFilter] || {}).map((category) => ({
                            label: category,
                            value: category
                        }))
                        : [])
                    ]}
                    onChange={(e) => {
                    handleCategoryChange(e.target.value);
                    }}
                    disabled={domainFilter === "all"}
                />

                {/* Subcategory Dropdown */}
                <BasicDropDown
                    sx={{ width: 150 }}
                    label="Subcategory"
                    value={subcategoryFilter}
                    items={[
                    { label: "All", value: "all" },
                    ...(domainFilter !== "all" && categoryFilter !== "all"
                        ? (categories[domainFilter][categoryFilter] || []).map(
                            (subcategory) => ({
                            label: subcategory,
                            value: subcategory
                            })
                        )
                        : [])
                    ]}
                    onChange={(e) => setSubcategoryFilter(e.target.value)}
                    disabled={categoryFilter === "all"}
                />
            </Stack>
            
            <Stack direction={"row"} gap={2}>
                <Button
                    variant="contained"
                    size="small"
                    sx={{ width: "fit-content", borderRadius: "10px" }}
                    onClick={() => {
                        setOpenCreateProductForm(true);
                    }}
                >
                    <AddIcon sx={{ width: 20, height: 20, marginRight: 1 }} />
                    {t("Create product")}
                </Button>
            </Stack>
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
                    <StyledTableCell>{row.name}</StyledTableCell>
                    <StyledTableCell>{row.sku}</StyledTableCell>
                    <StyledTableCell>{row.price}</StyledTableCell>
                    <StyledTableCell>
                        {row.stock}
                    </StyledTableCell>
                    <StyledTableCell>
                        <ProductDomain domain={row.domain}/>
                    </StyledTableCell>
                    <StyledTableCell>
                        <ProductCategory category={row.category}/>
                    </StyledTableCell>
                    <StyledTableCell sx={{ width: 155 }}>
                        <Tooltip title={t("Edit product")}>
                          <IconButton
                            color="primary"
                            aria-label="edit-role"
                            onClick={() => {
                              setOpenDialogInviteRole(true);
                              setSelectedId(row.id);
                            }}
                          >
                            <EditIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title={t("Delete product")}>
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

        <CreateProductForm
          open={openCreateProductForm}
          onClose={() => {
            setOpenCreateProductForm(false);
          }}
          orgId={orgId}
          fetchProductListData={fetchProductListData}
          products={products}
          categories={categories}
        />

        
        <BasicDeletePopupForm
          title={t("Delete Product")}
          open={openDeletePopup}
          onClose={() => {
            setOpenDeletePopup(false);
          }}
          handleSubmit={() => {
            handleDeleteProduct(selectedId);
          }}
        >
          {t("Are you sure want to remove this product, this action can not be undo ?")}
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
