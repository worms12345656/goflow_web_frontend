import { InputLabel, OutlinedInput, Stack, Select, MenuItem, FormHelperText } from "@mui/material";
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
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { format } from "date-fns";

const UpdateOACustomerInfo = ({ open, onClose, customerOA, oa, fetchOACustomerListData }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  // console.log("Cus", customerOA);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [location, setLocation] = useState(null);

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

  const { register, setValue, handleSubmit, control, formState, reset, watch } = useForm({
    reValidateMode: "onSubmit",
    defaultValues: {
      name: customerOA?.sharedInfo?.name,
      phone: customerOA?.sharedInfo?.phone,
      address: customerOA?.sharedInfo?.address,
      city: customerOA?.sharedInfo?.city,
      district: customerOA?.sharedInfo?.district,
      dob: customerOA?.sharedInfo?.user_dob ? new Date(customerOA.sharedInfo.user_dob) : null
    }
  });

  const errors = formState.errors;

  const onSubmit = handleSubmit(async (data) => {
    try {
      console.log("Data", data);
      const input = {
        oaCustomerId: customerOA.id,
        name: data.name,
        phone: data.phone,
        address: data.address,
        dob: format(data.dob, "dd/MM/yyyy"),
        city: data.city,
        district: data.district
      };
      const response = await apiClient.post("/oas/customers/update-info", input);
      setLoading(false);
      if (response.code === RESPONSE_STATUS_OK) {
        setOpenSnackbar(true);
        setSnackbarMessage(t("Customer info updated"));
        await fetchOACustomerListData();
        handleClose();
      } else {
        setDialogOpen(true);
        setDialogMessage(t(response.message));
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
      name: customerOA?.sharedInfo?.name,
      phone: customerOA?.sharedInfo?.phone,
      address: customerOA?.sharedInfo?.address,
      city: customerOA?.sharedInfo?.city,
      district: customerOA?.sharedInfo?.district,
      dob: customerOA?.sharedInfo?.user_dob ? new Date(customerOA.sharedInfo.user_dob) : null
    });
  };

  // Whenever customerOA changes, reset the form with new values
  useEffect(() => {
    if (customerOA) {
      reset({
        name: customerOA.sharedInfo?.name || "",
        phone: customerOA.sharedInfo?.phone || "",
        address: customerOA.sharedInfo?.address || "",
        city: customerOA.sharedInfo?.city || "",
        district: customerOA.sharedInfo?.district || "",
        dob: customerOA?.sharedInfo?.user_dob ? new Date(customerOA.sharedInfo.user_dob) : null
      });
    }
  }, [customerOA, reset]);

  const selectedCity = watch("city");
  const selectedDistrict = watch("district");

  // const fetchLocation = async () => {
  //   setLoading(true);
  //   const response = await apiClient.get(`/zalo-location`);
  //   setLocation(response.data);
  //   setLoading(false);
  // };

  // useEffect(() => {
  //   fetchLocation();
  // }, []);

  const cityData = location ? location.find((city) => city.level1_id === selectedCity) : null;
  const districts = cityData ? cityData.level2s : [];

  return (
    <>
      <BasicConfirmForm open={open} onClose={handleClose} title={t("Update OA Customer Info")} maxWidth="sm" handleConfirm={onSubmit}>
        <Stack spacing={1} sx={{ mb: 2 }}>
          <InputLabel style={{ fontWeight: "bold" }}>{t("Name")}</InputLabel>
          <Controller
            name="name"
            control={control}
            render={({ field }) => <OutlinedInput {...field} id="name" placeholder={t("Enter your name")} />}
          />

          {/* Phone Field */}
          <InputLabel style={{ fontWeight: "bold" }}>{t("Phone")}</InputLabel>
          <Controller
            name="phone"
            control={control}
            render={({ field }) => <OutlinedInput {...field} id="phone" placeholder={t("Enter your phone")} />}
          />
          {/* Date of Birth (DOB) */}
          <InputLabel style={{ fontWeight: "bold" }}>{t("Date of Birth")}</InputLabel>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <Controller
              name="dob"
              control={control}
              render={({ field }) => (
                <DatePicker
                  {...field}
                  onChange={(newDate) => {
                    setValue("dob", newDate); // Format will be handled below
                  }}
                  renderInput={(params) => (
                    <input {...params} placeholder="dd/MM/yyyy" value={field.value ? format(field.value, "dd/MM/yyyy") : ""} />
                  )}
                />
              )}
            />
          </LocalizationProvider>

          {/* Address Field */}
          <InputLabel style={{ fontWeight: "bold" }}>{t("Address")}</InputLabel>
          <Controller
            name="address"
            control={control}
            render={({ field }) => <OutlinedInput {...field} id="address" placeholder={t("Enter your address")} />}
          />

          {/* City */}
          <InputLabel style={{ fontWeight: "bold" }}>{t("City")}</InputLabel>
          <Controller
            name="city"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                onChange={(e) => {
                  field.onChange(e);
                  setValue("district", "");
                }}
                displayEmpty
              >
                {location.map((city) => (
                  <MenuItem key={city.level1_id} value={city.level1_id}>
                    {city.name}
                  </MenuItem>
                ))}
              </Select>
            )}
          />

          {/* District */}
          <InputLabel style={{ fontWeight: "bold" }}>{t("District")}</InputLabel>
          <Controller
            name="district"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                onChange={(e) => {
                  field.onChange(e);
                }}
                displayEmpty
                disabled={!districts.length}
              >
                {districts.map((district) => (
                  <MenuItem key={district.level2_id} value={district.level2_id}>
                    {district.name}
                  </MenuItem>
                ))}
              </Select>
            )}
          />
          <FormHelperText>{!districts.length && "Please select a city first."}</FormHelperText>
        </Stack>
      </BasicConfirmForm>

      <BasicBackdrop open={loading} />
      <ErrorDialog open={dialogOpen} onClose={handleCloseDialog} message={dialogMessage} />
      <BasicSnackbar open={openSnackbar} onClose={handleCloseSnackbar} message={snackbarMessage} />
    </>
  );
};

export default UpdateOACustomerInfo;
