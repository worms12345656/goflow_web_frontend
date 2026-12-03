import { InputLabel, OutlinedInput, Stack, Select, MenuItem, FormHelperText, Grid } from "@mui/material";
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
import { Controller, useForm } from "react-hook-form";
import apiClient from "@/js/core/ApiClient";
import BasicConfirmForm from "@/components/core/BasicConfirmForm";
import BasicDropDown from "@/components/BasicDropDown";

const CreateProductForm = ({ open, onClose, orgId, fetchProductListData, products, categories}) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { oa } = useSelector((state) => state.oa);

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

  // reset value in form

  const { register, handleSubmit, control, formState, reset, watch, setValue, setError } = useForm({
    reValidateMode: "onSubmit"
  });

  const [selectedDomain, setSelectedDomain] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const handleDomainChange = (domain) => {
    setSelectedDomain(domain);
    setSelectedCategory("");  // Reset category when domain changes
    setValue("category", "");
    setValue("subcategory", "");
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setValue("subcategory", "");
  };

  const errors = formState.errors;
  
  const onSubmit = handleSubmit(async (data) => {
    console.log("Data", data);
    setLoading(true);
    try {
      const response = await apiClient.post("/products/create", {
        oaId: oa?.id,
        name: data.name,
        sku: data.sku,
        domain: data.domain,
        category: data.category,
        subCategory: data.subcategory,
        price: data.price,
        stock: data.stock,
      });
      setLoading(false);
      if (response.code === RESPONSE_STATUS_OK) {
        setSnackbarMessage(t("Product created"));
        setOpenSnackbar(true);
        await fetchProductListData();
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
  
  const handleClose = () => {
    onClose();
    reset({
      name: "",
      sku: "",
      domain: "",
      category: "",
      subcategory: "",
      price: null,
      stock: null
    });
  };
  
  return (
    <>
      <BasicConfirmForm open={open} onClose={handleClose} title={t("Create new product")} maxWidth="sm" handleConfirm={onSubmit}>
        <Stack spacing={1} sx={{ mb: 2 }}>
          <InputLabel style={{ fontWeight: "bold" }}>{t("Product Name")}</InputLabel>
          <Controller
            name="name"
            control={control}
            rules={{
              required: t("Name is required"),
              // pattern: {
              //   value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              //   message: t("Must be a valid email")
              // }
            }}
            render={({ field, fieldState }) => (
              <>
                <OutlinedInput
                  {...field}
                  id="name"
                  type="text"
                  placeholder={t("Product Name")}
                  onChange={(e) => {
                    field.onChange(e);
                  }}
                  error={!!errors.name}
                />
                {errors.name && <FormHelperText error>{errors.name?.message}</FormHelperText>}
              </>
            )}
          />
        </Stack>
        <Stack spacing={1} sx={{ mb: 2 }}>
          <InputLabel style={{ fontWeight: "bold" }}>{t("Product Sku")}</InputLabel>
          <Controller
            name="sku"
            control={control}
            rules={{
              required: t("Sku is required")
            }}
            render={({ field, fieldState }) => (
              <>
                {/* <BasicDropDown
                  items={[
                    { label: t("Member"), value: "member" },
                    { label: t("Admin"), value: "admin" }
                  ]}
                  {...register("role")}
                  onChange={(e) => {
                    field.onChange(e);
                  }}
                ></BasicDropDown> */}
                <OutlinedInput
                  {...field}
                  id="sku"
                  type="text"
                  placeholder={t("Product Sku")}
                  onChange={(e) => {
                    field.onChange(e);
                  }}
                  error={!!errors.sku}
                />
                {errors.sku && <FormHelperText error>{errors.sku?.message}</FormHelperText>}
              </>
            )}
          />
        </Stack>
        <Stack direction="row" spacing={2} alignItems="center" sx={{mb: 2}}>
            {/* Domain Dropdown */}
            <Stack spacing={1} sx={{ width: 200 }}>
              <InputLabel  style={{ fontWeight: "bold" }}>{t('Domain')}</InputLabel>
              <Controller
                name="domain"
                control={control}
                defaultValue=""
                rules={{ required: "Domain is required" }}
                render={({ field, fieldState }) => (
                  <>
                    <Select
                      {...field}
                      value={field.value}
                      onChange={(e) => {
                        field.onChange(e);
                        handleDomainChange(e.target.value);
                      }}
                    >
                      {Object.keys(categories).map((domain) => (
                        <MenuItem key={domain} value={domain}>
                          {domain}
                        </MenuItem>
                      ))}
                    </Select>
                    {fieldState.error && <FormHelperText error>{fieldState.error.message}</FormHelperText>}
                  </>
                )}
              />
            </Stack>
            {/* Category Dropdown */}
            <Stack spacing={1} sx={{ width: 200 }}>
              <InputLabel  style={{ fontWeight: "bold" }}>{t("Product Category")}</InputLabel>
              <Controller
                name="category"
                control={control}
                defaultValue=""
                rules={{ required: "Category is required" }}
                render={({ field, fieldState }) => (
                  <>
                    <Select
                      {...field}
                      value={field.value}
                      onChange={(e) => {
                        field.onChange(e);
                        handleCategoryChange(e.target.value);
                      }}
                      disabled={!selectedDomain}
                    >
                      {selectedDomain &&
                        Object.keys(categories[selectedDomain]).map((category) => (
                          <MenuItem key={category} value={category}>
                            {category}
                          </MenuItem>
                        ))}
                    </Select>
                    {fieldState.error && <FormHelperText error>{fieldState.error.message}</FormHelperText>}
                  </>
                )}
              />
            </Stack>

            {/* Subcategory Dropdown */}
            <Stack spacing={1} sx={{ width: 200 }}>
              <InputLabel  style={{ fontWeight: "bold" }}>{t("Product SubCategory")}</InputLabel>
              <Controller
                name="subcategory"
                control={control}
                defaultValue=""
                rules={{ required: "Subcategory is required" }}
                render={({ field, fieldState }) => (
                  <>
                    <Select
                      {...field}
                      value={field.value}
                      disabled={!selectedCategory}
                      onChange={field.onChange}
                    >
                      {selectedCategory &&
                        categories[selectedDomain][selectedCategory].map((subcategory) => (
                          <MenuItem key={subcategory} value={subcategory}>
                            {subcategory}
                          </MenuItem>
                        ))}
                    </Select>
                    {fieldState.error && <FormHelperText error>{fieldState.error.message}</FormHelperText>}
                  </>
                )}
              />
            </Stack>
        </Stack>
        <Grid container spacing={1} sx={{ mb: 2 }}>
          <Grid item xs={6}>
            <InputLabel style={{ fontWeight: "bold" }}>{t("Price")}</InputLabel>
            <Controller
              name="price"
              control={control}
              render={({ field }) => (
                <>
                  <OutlinedInput
                    {...field}
                    id="price"
                    type="number"
                    placeholder={t("Price")}
                    error={!!errors.price}
                  />
                  {errors.price && <FormHelperText error>{errors.price?.message}</FormHelperText>}
                </>
              )}
            />
          </Grid>
          <Grid item xs={6}>
            <InputLabel style={{ fontWeight: "bold" }}>{t("Stock")}</InputLabel>
            <Controller
              name="stock"
              control={control}
              render={({ field }) => (
                <>
                  <OutlinedInput
                    {...field}
                    id="stock"
                    type="number"
                    placeholder={t("Stock")}
                    error={!!errors.stock}
                  />
                  {errors.stock && <FormHelperText error>{errors.stock?.message}</FormHelperText>}
                </>
              )}
            />
          </Grid>
        </Grid>
      </BasicConfirmForm>

      <BasicBackdrop open={loading} />
      <ErrorDialog open={dialogOpen} onClose={handleCloseDialog} message={dialogMessage} />
      <BasicSnackbar theme={"success"} open={openSnackbar} onClose={handleCloseSnackbar} message={snackbarMessage} />
    </>
  );
};

export default CreateProductForm;
