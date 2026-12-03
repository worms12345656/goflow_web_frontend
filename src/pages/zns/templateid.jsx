import { useTableAction } from "@/utils/pagination";
import { PlusCircleOutlined } from "@ant-design/icons";
import { Edit, KeyboardArrowLeft, KeyboardArrowRight, NavigateBefore, Remove } from "@mui/icons-material";
import FirstPageIcon from "@mui/icons-material/FirstPage";
import LastPageIcon from "@mui/icons-material/LastPage";
import { Button, Typography, Grid, Stack, Divider } from "@mui/material";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Card from "@mui/material/Card";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell, { tableCellClasses } from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableFooter from "@mui/material/TableFooter";
import TableHead from "@mui/material/TableHead";
import TablePagination from "@mui/material/TablePagination";
import TableRow from "@mui/material/TableRow";
import { styled, useTheme } from "@mui/material/styles";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import TablePaginationActions from "@/components/TablePaginationActions";
import Logo from "@/components/Logo/Logo";
import { RowStyled, Information, Label } from "@/components/information/information";
import MainCard from "@/components/MainCard";
import { useNavigate, useParams } from "react-router";
import OrgPageHeader from "@/components/cards/OrgPageHeader";
import apiClient from "@/js/core/ApiClient";
import { RESPONSE_STATUS_OK } from "@/js/Constant";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { TemplateQuality, TemplateStatus } from "./template";
import { useSelector } from "react-redux";
import BasicBackdrop from "@/components/core/BasicBackdrop";
const data = {
  templateId: 359592,
  templateName: "Thông báo cảm ơn khách mời",
  status: "ENABLE",
  listParams: [
    {
      name: "guest_name",
      require: true,
      type: "STRING",
      maxLength: 30,
      minLength: 0,
      acceptNull: false
    },
    {
      name: "public_path",
      require: true,
      type: "STRING",
      maxLength: 200,
      minLength: 0,
      acceptNull: false
    }
  ],
  timeout: 7200000,
  previewUrl: "https://account.zalo.cloud/znspreview/OsKTBFpDN8AbBUfPxa-Nkg==",
  templateQuality: "UNDEFINED",
  templateTag: "CUSTOMER_CARE",
  price: "200.0",
  applyTemplateQuota: false
};

const TemplateId = () => {
  const { t } = useTranslation();
  const [state, setState] = useState("state");
  const [direction, setDirection] = useState("direction");
  const [filter, setFilter] = useState("filter");
  const [allRecord, setAllRecord] = useState(true);
  const theme = useTheme();
  const { oa } = useSelector((state) => state.oa);
  const navigate = useNavigate();
  const [template, setTemplate] = useState(null);
  const { orgId, templateId } = useParams();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    const fetchTemplateData = async () => {
      const response = await apiClient.get(`/oas/templates/get?oaId=${oa?.id}&templateId=${templateId}`);
      if (response.code === RESPONSE_STATUS_OK) {
        setTemplate(response.data.oaTemplate);
        setLoading(false);
      }
    };
    templateId && oa && fetchTemplateData();
  }, [oa, templateId]);

  return (
    <>
      <Stack direction={"row"} gap={1} paddingTop={"20px"}>
        <MainCard sx={{ borderRadius: "16px", boxShadow: theme.customShadows.z1, flexGrow: 1 }}>
          {/* <RowStyled> */}
          <Button sx={{ marginLeft: 2 }} variant="contained" onClick={() => navigate(-1)} startIcon={<ArrowBackIcon />}>
            {t("Back")}
          </Button>
          {/* </RowStyled> */}
          <Stack sx={{ mt: 2 }}>
            <Typography variant="h3" sx={{ marginLeft: 2, marginBottom: 2 }}>
              {t("Template detail")}
            </Typography>
            <RowStyled>
              <Label label={t("Template Id")} sx={{ width: 300 }} />{" "}
              <Information>{template?.templateId || t("No Information")}</Information>
            </RowStyled>
            <RowStyled>
              <Label label={t("Template name")} sx={{ width: 300 }} />{" "}
              <Information>{template?.templateName || t("No Information")}</Information>
            </RowStyled>
            <RowStyled>
              <Label label={t("Status")} sx={{ width: 300 }} />{" "}
              <Information>
                <TemplateStatus status={template?.status || t("No Information")} />
              </Information>
            </RowStyled>
            <RowStyled>
              <Label label={t("Template timeout")} sx={{ width: 300 }} />{" "}
              <Information>{template?.timeout ? `${template?.timeout} ms` : t("No Information")} </Information>
            </RowStyled>
            <RowStyled>
              <Label label={t("Template quality")} sx={{ width: 300 }} />{" "}
              <Information>
                <TemplateQuality quality={template?.templateQuality || t("No Information")} />
              </Information>
            </RowStyled>
            <RowStyled>
              <Label label={t("Template tag")} sx={{ width: 300 }} />{" "}
              <Information>{template?.templateTag || t("No Information")}</Information>
            </RowStyled>
            <RowStyled>
              <Label label={t("Price per message")} sx={{ width: 300 }} />{" "}
              <Information>{template?.price ? `${template?.price} VNĐ` : t("No Information")}</Information>
            </RowStyled>
          </Stack>
          {/* <Stack sx={{mt: 2}}>
            <Typography variant="h3" sx={{marginLeft: 2, marginBottom: 2}}>{t("Template params")}</Typography>
            {template?.listParams?.length > 0 ? (
              template.listParams.map((param, index) => (
                <RowStyled key={index}>
                  <Label 
                    label={t(param.name || "Unknown Parameter")} 
                    sx={{ width: 300 }} 
                  />
                  <Information>
                    {t("Type")} : {param.type || "Unknown Type"}
                  </Information>
                  <Information>
                    {param.require !== undefined 
                      ? param.require ? t("Required") : t("Optional")
                      : t("Requirement Unknown")}
                  </Information>
                  <Information>
                    Sample Data: {template?.templateSampleData?.[param.name] || "No Sample Data"}
                  </Information>
                </RowStyled>
              ))
            ) : (
              <Information>No parameters available.</Information>
            )}
          </Stack> */}
          <Stack sx={{ mt: 2 }}>
            <Typography variant="h3" sx={{ marginLeft: 2, marginBottom: 2 }}>
              {t("Template params")}
            </Typography>
            {template?.listParams?.length > 0 ? (
              <TableContainer component={Paper} sx={{ marginLeft: 2 }}>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>{t("Parameter")}</TableCell>
                      <TableCell>{t("Parameter type")}</TableCell>
                      <TableCell>{t("Required")}</TableCell>
                      <TableCell>{t("Sample value")}</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {template.listParams.map((param, index) => (
                      <TableRow key={index}>
                        <TableCell>{param.name || t("Unknown Parameter")}</TableCell>
                        <TableCell>{param.type || t("Unknown Type")}</TableCell>
                        <TableCell>
                          {param.require !== undefined ? (param.require ? t("Required") : t("Optional")) : t("Requirement Unknown")}
                        </TableCell>
                        <TableCell>{template?.templateSampleData?.[param.name] || t("No Sample Data")}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : (
              <Information sx={{ marginLeft: 2, marginBottom: 2 }}>{t("No parameters available.")}</Information>
            )}
          </Stack>
        </MainCard>
        <Card sx={{ borderRadius: "16px", boxShadow: theme.customShadows.z1, width: "450px", padding: "16px" }}>
          <Typography variant="h3" sx={{ marginTop: 8, marginLeft: 2, marginBottom: 4 }}>
            {t("Preview template")}
          </Typography>
          <iframe
            src={template?.previewUrl}
            style={{
              // marginLeft: "-2px",
              // marginTop: "-2px",
              width: "calc(100% + 2px)",
              height: "355px",
              border: "none"
            }}
          ></iframe>
        </Card>
      </Stack>
      <BasicBackdrop open={loading} />
    </>
  );
};

export default TemplateId;
