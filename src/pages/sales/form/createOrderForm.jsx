import { InputLabel, OutlinedInput, Stack, Select, MenuItem, FormHelperText, Grid, Typography, Button, TextField, Tooltip, Avatar } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import ErrorDialog from "@/components/core/ErrorDialog";
import { RESPONSE_STATUS_ERROR, RESPONSE_STATUS_OK, SERVER_ERROR_MESSAGE } from "@/js/Constant";
import BasicPopupForm from "@/components/core/BasicPopupForm";
import BasicBackdrop from "@/components/core/BasicBackdrop";
import BasicSnackbar from "@/components/core/BasicSnackbar";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import apiClient from "@/js/core/ApiClient";
import BasicConfirmForm from "@/components/core/BasicConfirmForm";
import BasicDropDown from "@/components/BasicDropDown";
import RemoveShoppingCartIcon from '@mui/icons-material/RemoveShoppingCart';

const CreateOrderForm = ({ open, onClose, fetchOrderListData, orders, customer }) => {

  // console.log("Custoemr", customer);
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { oa } = useSelector((state) => state.oa);

  const [products, setProducts] = useState([]);
  const [oaCustomers, setOaCustomers] = useState([]);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const [loading, setLoading] = useState(false);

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

  const { control, handleSubmit, watch, setValue, reset, formState: { errors }} = useForm({
    defaultValues: {
      oaCustomer: customer ? customer.id : null,
      name: "",
      phone: "",
      address: "",
      items: []
    },
    mode: "onSubmit",
    criteriaMode: "all",
    resolver: async (data, context) => {
      const errors = {};
      // Validate Customer Details
      if (!data.oaCustomer) {
        errors.oaCustomer = { type: "required", message: t("Please select a customer.") };
      }
      if (!data.name) {
        errors.name = { type: "required", message: t("Customer name is required.") };
      }
      if (!data.phone) {
        errors.phone = { type: "required", message: t("Customer phone is required.") };
      }
      if (!data.address) {
        errors.address = { type: "required", message: t("Customer address is required.") };
      }
      if (!data.items || data.items.length === 0) {
        errors.items = { type: "required", message: t("You must add at least one product to the cart.") };
      } else {
        data.items.forEach((item, index) => {
          if (!item.product) {
            errors[`items.${index}.product`] = { type: "required", message: t("Product is required.") };
          }
          if (!item.quantity || item.quantity <= 0) {
            errors[`items.${index}.quantity`] = { type: "required", message: t("Quantity must be at least 1.") };
          }
          if (!item.price || item.price < 0) {
            errors[`items.${index}.price`] = { type: "required", message: t("Price must be at least 0.") };
          }
        });
      }

      return {
        values: data,
        errors,
      };
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items"
  });

  // const onSubmit = (data: any) => {
  //   console.log(data);
  // };

  // const calculateTotal = (productId, quantity) => {
  //   // const product = products.find((p) => p.id === productId);
  //   // return product ? product.price * quantity : 0;
  // };
  const handleClose = () => {
    onClose();
    reset({
      oaCustomer: customer ? customer.id : null,
      items: [],
      name: "",
      phone: "",
      address: "",
    });
  };
  
  

  const onSubmit = handleSubmit(async (data) => {
    console.log('data', data);
    setLoading(true);
    try {
      const response = await apiClient.post("/orders/create", {
        oaId: oa?.id,
        customerName: data.name,
        customerPhone: data.phone,
        customerAddress: data.address,
        items: data.items,
        oaCustomerId: data.oaCustomer
      });
      setLoading(false);
      if (response.code === RESPONSE_STATUS_OK) {
        setSnackbarMessage(t("Order created"));
        setOpenSnackbar(true);
        await fetchOrderListData();
        handleClose();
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
  });

  const fetchProductListData = async () => {
    const response = await apiClient.get(`/products/list?oaId=${oa?.id}`);
    if (response.code === RESPONSE_STATUS_OK) {
        setProducts(response.data.products);
    }
  };

  const fetchOACustomerListData = async () => {
    const response = await apiClient.get(`/oas/customers/list?oaId=${oa?.id}`);
    if (response.code === RESPONSE_STATUS_OK) {
      setOaCustomers(response.data.oaCustomers);
    }
  };


  useEffect(() => {
    oa && fetchProductListData();
    oa && fetchOACustomerListData();
  }, [oa]);


  

  
  
  return (
    <>
      <BasicConfirmForm open={open} onClose={handleClose} title={t("Create new order")} maxWidth="sm" handleConfirm={onSubmit}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Stack spacing={2} sx={{ mb: 4 }}>
            <Typography variant="h6">{t("Customer Details")}</Typography>
            <Controller
              name="oaCustomer"
              control={control}
              rules={{ required: t("Zalo account is required") }}
              render={({ field, fieldState: { error } }) => (
                <TextField
                  select
                  fullWidth
                  label={t("Zalo account")}
                  error={!!error} // Highlights the field if there's an error
                  helperText={error ? error.message : ""} // Displays the error message
                  value={field.value || ""} // Ensure the field displays the selected value
                  onChange={(e) => {
                    const selectedCustomer = oaCustomers.find((c) => c.id === e.target.value);
                    field.onChange(selectedCustomer?.id || ""); // Pass the selected ID back to the form
                  }}
                >
                  {oaCustomers.map((oaCustomer) => (
                    <MenuItem key={oaCustomer.id} value={oaCustomer.id}>
                      <Avatar
                        src={oaCustomer.avatar}
                        alt={oaCustomer.displayName}
                        sx={{ width: 24, height: 24, marginRight: 1 }}
                      />
                      {oaCustomer.displayName}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            />
            <TextField
              label={t("Customer name")}
              variant="outlined"
              error={!!errors.name}
              helperText={errors.name ? t("Customer name is required") : ""}
              {...control.register("name", { required: true })}
            />
            <TextField
              label={t("Customer phone")}
              variant="outlined"
              error={!!errors.phone}
              helperText={errors.phone ? t("Customer name is required") : ""}
              {...control.register("phone", { required: true })}
            />
            <TextField
              label={t("Customer address")}
              variant="outlined"
              error={!!errors.address}
              helperText={errors.address ? t("Customer address is required") : ""}
              {...control.register("address", { required: true })}
            />
          </Stack>

          <Typography variant="h6">{t('Order Items')}</Typography>
            {errors.items?.message && (
              <Typography color="error">{errors.items.message}</Typography>
            )}
            {fields.map((item, index) => {
              const productId = watch(`items.${index}.product`);
              const quantity = watch(`items.${index}.quantity`) || 0;
              const price =  watch(`items.${index}.price`) || 0;
              const total =  watch(`items.${index}.total`) || 0;
              return (
                <Grid container spacing={1} key={item.id} alignItems="center" sx={{ pt: 1, mb: 2 }}>
                  <Grid item xs={4}>
                    <Controller
                      name={`items.${index}.product`}
                      control={control}
                      render={({ field }) => (
                        <TextField
                          select
                          fullWidth
                          label={t("Product")}
                          {...field}
                          onChange={(e) => {
                            const selectedProduct = products.find((p) => p.id === e.target.value);
                            field.onChange(e);
                            setValue(`items.${index}.price`, ""); // Clear price when product changes
                            setValue(`items.${index}.quantity`, 1); // Reset quantity
                            setValue(`items.${index}.total`, 0); // Reset total
                          }}
                        >
                          {products.map((product) => (
                            <MenuItem key={product.id} value={product.id}>
                              {product.name} - {product.sku}
                            </MenuItem>
                          ))}
                        </TextField>
                      )}
                    />
                  </Grid>

                  <Grid item xs={2}>
                    <Controller
                      name={`items.${index}.quantity`}
                      control={control}
                      render={({ field }) => (
                        <OutlinedInput
                          {...field}
                          type="number"
                          placeholder={t("Quantity")}
                          onChange={(e) => {
                            const value = Number(e.target.value) || 1;
                            field.onChange(value);
                            const currentPrice = watch(`items.${index}.price`);
                            setValue(`items.${index}.total`, currentPrice * value || 0);
                          }}
                        />
                      )}
                    />
                  </Grid>

                  <Grid item xs={2}>
                    <Controller
                      name={`items.${index}.price`}
                      control={control}
                      render={({ field }) => (
                        <OutlinedInput
                          {...field}
                          type="number"
                          placeholder={t("Price")}
                          onChange={(e) => {
                            const value = Number(e.target.value) || 0;
                            field.onChange(value);
                            const quantity = watch(`items.${index}.quantity`);
                            setValue(`items.${index}.total`, value * quantity);
                          }}
                        />
                      )}
                    />
                  </Grid>

                  <Grid item xs={3}>
                    <Typography>
                      {t("Total")}: ${watch(`items.${index}.total`) || 0}
                    </Typography>
                  </Grid>

                  <Grid item xs={1}>
                    <Tooltip color="error" title={t("Remove item")} onClick={()=>remove(index)}>
                      <RemoveShoppingCartIcon/>
                    </Tooltip>
                    
                  </Grid>
                </Grid>
              );
            })}

          <Button
            variant="outlined"
            sx={{ mt: 2 }}
            onClick={() => append({ })}
          >
            {t("Add item")}
          </Button>

          {/* Order Total Section */}
          <Grid container justifyContent="flex-end" sx={{ mt: 3 }}>
            <Grid item xs={4}>
              <Typography variant="h6" align="right">
                {t("Total Order")}: ${fields.reduce((sum, _, index) => sum + (watch(`items.${index}.total`) || 0), 0)}
              </Typography>
            </Grid>
          </Grid>
        </form>
      </BasicConfirmForm>

      <BasicBackdrop open={loading} />
      <ErrorDialog open={dialogOpen} onClose={handleCloseDialog} message={dialogMessage} />
      <BasicSnackbar theme={"success"} open={openSnackbar} onClose={handleCloseSnackbar} message={snackbarMessage} />
    </>
  );
};

export default CreateOrderForm;
