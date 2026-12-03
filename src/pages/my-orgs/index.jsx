import MainCard from "@/components/MainCard";
import OrgPageHeader from "@/components/cards/OrgPageHeader";
import { Business, Category, Description, Email, Face, Group, Person, Phone } from "@mui/icons-material";
import { Box, CardContent, Grid, Link, Typography, useTheme, Stack, Button, Card } from "@mui/material";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import AddOrganizationForm from "./form/addOrganizationForm";
import apiClient from "@/js/core/ApiClient";
import { RESPONSE_STATUS_OK } from "@/js/Constant";
import { BasicRole, BasicStatus } from "@/components/BasicStatus";
import nodataimage from "../../assets/images/nodata.svg";
import { useAppDispatch, useAppSelector } from "@/store";
import { setOrgs } from "@/store/reducers/orgs";
import BasicBackdrop from "@/components/core/BasicBackdrop";

const cards = [
  {
    id: 1,
    orgnization: "OrgnizationA",
    numberMember: 25,
    email: "nguyenvana@gmail.com",
    phone: "0123456789",
    role: "DEV"
  },
  {
    id: 2,
    orgnization: "OrgnizationAB",
    numberMember: 30,
    email: "tranthib@gmail.com",
    phone: "0987654321",
    role: "Leader"
  },
  {
    id: 3,
    orgnization: "OrgnizationAC",
    numberMember: 35,
    email: "phamvanc@gmail.com",
    phone: "0333333333",
    role: "DEV"
  },
  { id: 4, orgnization: "OrgnizationAD", numberMember: 28, email: "lethid@gmail.com", phone: "0444444444", role: "DEV" },
  {
    id: 5,
    orgnization: "OrgnizationAE",
    numberMember: 40,
    email: "hoangvane@gmail.com",
    phone: "0555555555",
    role: "Leader"
  },
  {
    id: 6,
    orgnization: "OrgnizationAF",
    numberMember: 22,
    email: "ngothif@gmail.com",
    phone: "0666666666",
    role: "Leader"
  }
];

export default function MyOrganizations() {
  const theme = useTheme();
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const { orgs } = useAppSelector((state) => state.orgs);
  const { user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);

  const getOrgs = async () => {
    const orgsResponse = await apiClient.get(`/users/orgs`);
    if (orgsResponse.code === RESPONSE_STATUS_OK) {
      dispatch(setOrgs(orgsResponse.data));
      setLoading(false);
    } else {
      //navigate("500")
    }
  };

  const onClose = () => {
    setOpen(false);
  };

  useEffect(() => {
    setLoading(true);
    getOrgs();
  }, []);

  return (
    <>
      <OrgPageHeader title={t("My Organizations")} subTitle={t("Place you can find your organization")}></OrgPageHeader>
      {user && user.role === "admin" && (
        <Stack direction={"row"} justifyContent={"flex-end"}>
          <Button variant="contained" onClick={() => setOpen(true)}>
            {t("Add Organization")}
          </Button>
        </Stack>
      )}

      <Grid container spacing={4} sx={{ paddingTop: 3 }}>
        {orgs.length > 0 ? (
          orgs.map((card) => (
            <>
              <Grid item xs={4} key={`organization_${card.id}`}>
                <Card
                  sx={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    alignItems: "center",
                    border: "1px solid",
                    borderRadius: 4,
                    borderColor: theme.palette.grey.A800,
                    boxShadow: "inherit"
                  }}
                >
                  <CardContent sx={{ padding: "40px" }}>
                    <Stack alignItems={"end"} sx={{ mb: 2 }}>
                      <BasicRole
                        sx={{ width: "fit-content", color: theme.palette.primary["main"], borderColor: theme.palette.primary["main"] }}
                        role={card.role}
                      ></BasicRole>
                    </Stack>
                    <Stack sx={{ gap: "8px" }}>
                      <Box sx={{ textAlign: "center" }}>
                        <img src={"./orgs.png"} width={"100%"} height={"100%"} alt="orgs"></img>
                      </Box>
                      <Typography
                        component={"h4"}
                        sx={{
                          color: theme.palette.primary["main"],
                          fontSize: 20,
                          fontWeight: "700",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          maxWidth: 250,
                          minHeight: 55
                        }}
                      >
                        {card.org.name}
                      </Typography>
                      <Typography variant="span" sx={{ display: "flex", alignItems: "center" }}>
                        <Description sx={{ width: 20, height: 20, marginRight: 1 }} />
                        <Typography> {`${t("Description")}: ${card.org.description}`}</Typography>
                      </Typography>
                      <Typography variant="span" sx={{ display: "flex", alignItems: "center" }}>
                        <Category sx={{ width: 20, height: 20, marginRight: 1 }} />
                        {`${t("Category")}: ${card.org.category}`}
                      </Typography>
                    </Stack>
                  </CardContent>
                  <Box
                    sx={{
                      marginBottom: 2,
                      marginX: "auto",
                      textAlign: "center"
                    }}
                  >
                    <Button variant="contained" href={`/orgs/${card.org.id}/setting/organization`} sx={{ borderRadius: "8px" }}>
                      {t("Detail")}
                    </Button>
                  </Box>
                </Card>
              </Grid>
            </>
          ))
        ) : (
          <Stack sx={{ width: "100%", justifyContent: "center", alignItems: "center", height: "700px", gap: 5 }}>
            <img
              src={nodataimage}
              alt="goflow"
              width={"310px"}
              height={"211px"}
              style={{ transform: "scale(2)", transformOrigin: "center" }}
            />
            <Typography sx={{ fontSize: "16px", marginTop: 5 }}>{t("No data available at the moment. Please wait")}</Typography>
          </Stack>
        )}
      </Grid>
      <AddOrganizationForm open={open} onClose={onClose} getOrgs={getOrgs}></AddOrganizationForm>
      <BasicBackdrop open={loading} />
    </>
  );
}
