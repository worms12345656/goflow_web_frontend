import { useState, useEffect } from "react";
// material-ui
import { useTableAction } from "@/utils/pagination";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableRow from "@mui/material/TableRow";
import { styled, useTheme } from "@mui/material/styles";
import { useTranslation } from "react-i18next";
import { Stack, TextField, Typography, Card, Grid, Button, Box, Avatar, Divider, InputLabel, OutlinedInput } from "@mui/material";
import Logo from "@/components/Logo/Logo";
import { useParams } from "react-router";
import { Controller, useForm } from "react-hook-form";
import apiClient from "@/js/core/ApiClient";
import { RESPONSE_STATUS_OK } from "@/js/Constant";
import { useDispatch, useSelector } from "react-redux";
import MainCard from "@/components/MainCard";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import PhoneEnabledOutlinedIcon from "@mui/icons-material/PhoneEnabledOutlined";
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import CenterFocusStrongIcon from "@mui/icons-material/CenterFocusStrong";
import { BusinessOutlined, CategoryOutlined, DescriptionOutlined } from "@mui/icons-material";
import { setOA } from "@/store/reducers/oa";

// ==============================|| DASHBOARD - DEFAULT ||============================== //

const SettingOA = () => {
  const { t } = useTranslation();
  const [allRecord, setAllRecord] = useState(true);
  const theme = useTheme();
  const [data, setData] = useState();
  const { orgId } = useParams();
  const { oa } = useSelector((state) => state.oa);
  const dispatch = useDispatch();

  const { register, control, formState, handleSubmit, setValue } = useForm();
  const errors = formState.errors;

  return (
    <Box sx={{ pt: 4 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} lg={5} md={4} sm={12}>
          <Card
            sx={{
              height: "100%",
              pl: 2,
              pr: 2,
              pt: 2,
              borderRadius: "16px",
              boxShadow: "inherit",
              border: "1px solid",
              borderColor: "#e6ebf1"
            }}
          >
            <Stack
              htmlFor="upload-avatar"
              className="user-avatar-container"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: "2rem"
              }}
            >
              <Box width={"100%"} height={"200px"}>
                <img src={oa ? oa?.zaloInfo?.cover : ""} width={"100%"} height={"100%"} alt="zalo"></img>
              </Box>
              <Avatar
                className="user-avatar"
                sx={{ mt: -8 }}
                src={oa ? oa?.zaloInfo?.avatar : ""}
                style={{
                  width: "8rem",
                  height: "8rem"
                }}
              ></Avatar>
            </Stack>
            <Typography variant="h5" align="center" sx={{ mb: 3 }}>
              {oa ? oa?.zaloInfo?.name : ""}
            </Typography>

            <Divider></Divider>
            <Typography variant="h4" align="center" color="primary" sx={{ mt: 2 }}>
              {t("OA Information")}
            </Typography>

            <Grid container justifyContent="space-between" spacing={1} style={{ marginTop: "8px" }}>
              <Grid item xs={2}>
                <CategoryOutlined />
              </Grid>
              <Grid item xs={10}>
                <Typography variant="body1" textAlign={"end"}>
                  {oa && oa.zaloInfo && oa.zaloInfo.cate_name ? oa.zaloInfo.cate_name : t("No Information")}
                </Typography>
              </Grid>
            </Grid>
            <Grid container justifyContent="space-between" spacing={1} style={{ marginTop: "2px" }}>
              <Grid item xs={2}>
                <DescriptionOutlined />
              </Grid>
              <Grid item xs={10}>
                <Typography variant="body1" textAlign={"end"}>
                  {oa && oa.zaloInfo && oa.zaloInfo.description ? oa.zaloInfo.description : t("No Information")}
                </Typography>
              </Grid>
            </Grid>
            <Grid container justifyContent="space-between" spacing={1} style={{ marginTop: "2px" }}>
              <Grid item xs={2}>
                <BusinessOutlined />
              </Grid>
              <Grid item xs={10}>
                <Typography variant="body1" textAlign={"end"}>
                  {" "}
                  {oa && oa.zaloInfo && oa.zaloInfo.oa_id ? oa.zaloInfo.oa_id : t("No Information")}
                </Typography>
              </Grid>
            </Grid>
          </Card>
        </Grid>

        <Grid item xs={12} lg={7} md={8} sm={12}>
          <MainCard title={t("OA Detail Information")} sx={{ height: "100%", pt: 4 }}>
            <Grid container spacing={3}>
              <Grid item xs={6} sx={{ pt: 0 }}>
                <Stack spacing={1}>
                  <InputLabel>{t("OA Name")}</InputLabel>
                  <Controller
                    name="name"
                    control={control}
                    rules={{
                      required: t("Name is required"),
                      maxLength: { value: 255, message: t("Name too long") }
                    }}
                    render={({ field, fieldState }) => (
                      <>
                        <OutlinedInput
                          readOnly
                          {...field}
                          id="name"
                          type="text"
                          placeholder={oa && oa.zaloInfo && oa.zaloInfo.name ? oa.zaloInfo.name : t("OA Name")}
                          error={!!errors.name}
                        />
                        {errors.name && <FormHelperText error>{errors.name?.message}</FormHelperText>}
                      </>
                    )}
                  />
                </Stack>
              </Grid>
              <Grid item xs={6} sx={{ pt: 0 }}>
                <Stack spacing={1}>
                  <InputLabel>{t("OA Category")}</InputLabel>
                  <Controller
                    name="category"
                    control={control}
                    rules={{
                      required: t("Category is required"),
                      maxLength: { value: 255, message: t("Category too long") }
                    }}
                    render={({ field, fieldState }) => (
                      <>
                        <OutlinedInput
                          {...field}
                          id="category"
                          type="text"
                          readOnly
                          placeholder={oa && oa.zaloInfo && oa.zaloInfo.cate_name ? oa.zaloInfo.cate_name : t("OA Category")}
                          onChange={(e) => {
                            field.onChange(e);
                          }}
                          error={!!errors.category}
                        />
                        {errors.category && <FormHelperText error>{errors.category?.message}</FormHelperText>}
                      </>
                    )}
                  />
                </Stack>
              </Grid>
              <Grid item xs={12}>
                <Stack spacing={1}>
                  <InputLabel>{t("Description")}</InputLabel>
                  <Controller
                    name="description"
                    control={control}
                    rules={{
                      required: t("Description is required"),
                      maxLength: { value: 255, message: t("Description too long") }
                    }}
                    render={({ field, fieldState }) => (
                      <>
                        <OutlinedInput
                          {...field}
                          id="description"
                          type="text"
                          readOnly
                          placeholder={oa && oa.zaloInfo && oa.zaloInfo.description ? oa.zaloInfo.description : t("Description")}
                          onChange={(e) => {
                            field.onChange(e);
                          }}
                          error={!!errors.description}
                        />
                        {errors.description && <FormHelperText error>{errors.description?.message}</FormHelperText>}
                      </>
                    )}
                  />
                </Stack>
              </Grid>
              <Grid item xs={12} md={6} sx={{ pt: 0 }}>
                <Stack spacing={1}>
                  <InputLabel>{t("OA Package")}</InputLabel>
                  <Controller
                    name="package"
                    control={control}
                    rules={{
                      required: t("District is required"),
                      maxLength: { value: 255, message: t("District too long") }
                    }}
                    render={({ field, fieldState }) => (
                      <>
                        <OutlinedInput
                          {...field}
                          id="district"
                          type="text"
                          placeholder={oa && oa.zaloInfo && oa.zaloInfo.package_name ? oa.zaloInfo.package_name : t("OA Package Name")}
                          onChange={(e) => {
                            field.onChange(e);
                          }}
                          readOnly
                          error={!!errors.district}
                        />
                        {errors.district && <FormHelperText error>{errors.district?.message}</FormHelperText>}
                      </>
                    )}
                  />
                </Stack>
                <Stack spacing={1} sx={{ mt: 2 }}>
                  <InputLabel>{t("Package Auto Renew Date")}</InputLabel>
                  <Controller
                    name="package_auto_renew_date"
                    control={control}
                    rules={{
                      required: t("Address is required"),
                      maxLength: { value: 255, message: t("Address too long") }
                    }}
                    render={({ field, fieldState }) => (
                      <>
                        <OutlinedInput
                          {...field}
                          id="package_auto_renew_date"
                          type="text"
                          placeholder={
                            oa && oa.zaloInfo && oa.zaloInfo.package_auto_renew_date
                              ? oa.zaloInfo.package_auto_renew_date
                              : t("No Information")
                          }
                          onChange={(e) => {
                            field.onChange(e);
                          }}
                          readOnly
                          error={!!errors.address}
                        />
                        {errors.address && <FormHelperText error>{errors.address?.message}</FormHelperText>}
                      </>
                    )}
                  />
                </Stack>
                <Stack spacing={1} sx={{ mt: 2 }}>
                  <InputLabel>{t("Package Valid Through Date")}</InputLabel>
                  <Controller
                    name="package_valid_through_date"
                    control={control}
                    rules={{
                      required: t("Address is required"),
                      maxLength: { value: 255, message: t("Address too long") }
                    }}
                    render={({ field, fieldState }) => (
                      <>
                        <OutlinedInput
                          {...field}
                          id="address"
                          type="text"
                          placeholder={
                            oa && oa.zaloInfo && oa.zaloInfo.package_valid_through_date
                              ? oa.zaloInfo.package_valid_through_date
                              : t("No Information")
                          }
                          onChange={(e) => {
                            field.onChange(e);
                          }}
                          readOnly
                          error={!!errors.address}
                        />
                        {errors.address && <FormHelperText error>{errors.address?.message}</FormHelperText>}
                      </>
                    )}
                  />
                </Stack>
              </Grid>
              <Grid item xs={12} md={6} sx={{ pt: 0 }}>
                <Stack spacing={1}>
                  <InputLabel>{t("OA Type")}</InputLabel>
                  <Controller
                    name="province"
                    control={control}
                    rules={{
                      required: t("Province is required"),
                      maxLength: { value: 255, message: t("Province too long") }
                    }}
                    render={({ field, fieldState }) => (
                      <>
                        <OutlinedInput
                          {...field}
                          id="Province"
                          type="text"
                          placeholder={oa && oa.zaloInfo && oa.zaloInfo.oa_type ? oa.zaloInfo.oa_type : t("OA Type")}
                          readOnly
                          onChange={(e) => {
                            field.onChange(e);
                          }}
                          error={!!errors.province}
                        />
                        {errors.province && <FormHelperText error>{errors.province?.message}</FormHelperText>}
                      </>
                    )}
                  />
                </Stack>
                <Stack spacing={1} sx={{ mt: 2 }}>
                  <InputLabel>{t("OA Verified")}</InputLabel>
                  <Controller
                    name="address"
                    control={control}
                    rules={{
                      required: t("Address is required"),
                      maxLength: { value: 255, message: t("Address too long") }
                    }}
                    render={({ field, fieldState }) => (
                      <>
                        <OutlinedInput
                          {...field}
                          id="address"
                          type="text"
                          placeholder={oa && oa.zaloInfo && oa.zaloInfo.is_verified ? t("Verifed") : t("No Verified")}
                          onChange={(e) => {
                            field.onChange(e);
                          }}
                          readOnly
                          error={!!errors.address}
                        />
                        {errors.address && <FormHelperText error>{errors.address?.message}</FormHelperText>}
                      </>
                    )}
                  />
                </Stack>
              </Grid>
            </Grid>
          </MainCard>
        </Grid>
      </Grid>
    </Box>
  );
};

export default SettingOA;
