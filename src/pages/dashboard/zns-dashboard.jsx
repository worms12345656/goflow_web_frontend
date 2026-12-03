import { useEffect, useRef, useState } from "react";
// material-ui
import PaidIcon from "@mui/icons-material/Paid";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Card,
  Grid,
  MenuItem,
  Select,
  Stack,
  Typography,
  styled,
  Step,
  Stepper,
  StepLabel
} from "@mui/material";
// project import
// assets
import Check from "@mui/icons-material/Check";
import BasicDateTimePicker from "@/components/BasicTimeDatePicker";
import MainCard from "@/components/MainCard";
import OrgPageHeader from "@/components/cards/OrgPageHeader";
import { defaultOptions } from "@/components/chart/column";
import NumberCard from "@/components/core/statistic/NumberCard";
import { useTheme } from "@emotion/react";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import LinearProgress, { linearProgressClasses } from "@mui/material/LinearProgress";
import * as Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { useTranslation } from "react-i18next";
import { useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import StepConnector, { stepConnectorClasses } from "@mui/material/StepConnector";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import { RESPONSE_STATUS_OK } from "@/js/Constant";
import apiClient from "@/js/core/ApiClient";
import { useAppDispatch } from "@/store";
import { checkValue, noDataColumnChartOption } from "@/utils/convert";
import {
  formatDateString,
  getAMonthFromToday,
  getSevenDayFromToday,
  getStartOfToday,
  getThreeMonthFromToday,
  getToday
} from "@/utils/datetime";
import { ArrowDropDown, ArrowDropUp, PlayArrow, PlayArrowOutlined } from "@mui/icons-material";
import dayjs from "dayjs";
import BasicBackdrop from "@/components/core/BasicBackdrop";

const QontoConnector = styled(StepConnector)(({ theme }) => ({
  gap: 0,
  zIndex: 1,
  [`&.${stepConnectorClasses.alternativeLabel}`]: {
    top: 6,
    left: "calc(-50%)",
    // right: "calc(50% + 16px)",
    width: "100%"
  },
  [`&.${stepConnectorClasses.active}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: theme.palette.primary["main"]
    }
  },
  [`&.${stepConnectorClasses.completed}`]: {
    [`& .${stepConnectorClasses.line}`]: {
      borderColor: theme.palette.primary["main"]
    }
  },
  [`& .${stepConnectorClasses.line}`]: {
    borderColor: "#eaeaf0",
    borderTopWidth: 2,
    borderRadius: 1,
    ...theme.applyStyles("dark", {
      borderColor: theme.palette.grey[800]
    })
  }
}));

const QontoStepIconRoot = styled("div")(({ theme }) => ({
  color: "#eaeaf0",
  display: "flex",
  alignItems: "center",
  overflow: "hidden",
  zIndex: 3,
  width: 20,
  height: 16,
  transform: "rotate(90deg)",
  "& .QontoStepIcon-completedIcon": {
    color: theme.palette.primary["main"],
    zIndex: 4
  },
  "& .QontoStepIcon-circle": {
    color: "currentColor"
  },
  ...theme.applyStyles("dark", {
    color: theme.palette.grey[700]
  }),
  variants: [
    {
      props: ({ ownerState }) => ownerState.active,
      style: {
        color: theme.palette.primary["main"]
      }
    }
  ]
}));

function QontoStepIcon(props) {
  const { active, completed, className } = props;

  return (
    <QontoStepIconRoot ownerState={{ active }} className={className}>
      {completed ? (
        <>
          <PlayArrowOutlined className="QontoStepIcon-completedIcon" />
        </>
      ) : (
        <PlayArrowIcon className="QontoStepIcon-circle" />
      )}
    </QontoStepIconRoot>
  );
}

const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
  height: 10,
  borderRadius: 5,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: theme.palette.grey[200],
    ...theme.applyStyles("dark", {
      backgroundColor: theme.palette.grey[800]
    })
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 5,
    backgroundColor: "#1a90ff",
    ...theme.applyStyles("dark", {
      backgroundColor: "#308fe8"
    })
  }
}));

const totalOptions = {
  ...defaultOptions,
  colors: ["#E33226", "#91DE8B"],
  xAxis: {
    categories: ["02-08", "03-08", "04-08", "05-08", "06-08", "07-08", "08-08"]
  },
  yAxis: {
    min: 0,
    title: {
      text: "Số tin gửi"
    },
    stackLabels: {
      enabled: true
    }
  },
  series: [
    {
      name: "Thất bại",
      data: [0, 0, 2, 8, 0, 0, 0]
    },
    {
      name: "Thành công",
      data: [0, 1, 1, 3, 0, 0, 1]
    }
  ]
};

const StaticCard = ({ label, number, color }) => (
  <Card sx={{ padding: "16px", width: "20%" }}>
    <Stack direction={"row"} sx={{ alignItems: "center", paddingBottom: "16px" }} gap={1}>
      <Typography component={"div"} sx={{ backgroundColor: color, padding: "10px", paddingBottom: "5px", borderRadius: "10px" }}>
        <PaidIcon sx={{ width: "20px", height: "20px", color: "white" }} />
      </Typography>
      <Typography component={"div"} sx={{ fontWeight: "500", fontSize: "18px" }}>
        {label}
      </Typography>
    </Stack>
    <Typography component={"div"} sx={{ fontWeight: "700", fontSize: "30px" }}>
      {number}
    </Typography>
  </Card>
);

const OAMessageChart = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const chartOptions = {
    chart: {
      type: "column"
    },
    title: {
      text: "",
      align: "left"
    },
    xAxis: {
      categories: ["02-08", "03-08", "04-08", "05-08", "06-08", "07-08", "08-08"]
    },
    yAxis: {
      min: 0,
      title: {
        text: "Số tin nhắn"
      },
      stackLabels: {
        enabled: true
      }
    },
    legend: {
      align: "left",
      x: 1000,
      verticalAlign: "top",
      y: 70,
      floating: true,
      backgroundColor: Highcharts.defaultOptions.legend?.backgroundColor || "white",
      borderColor: "#CCC",
      borderWidth: 1,
      shadow: false
    },
    plotOptions: {
      column: {
        stacking: "normal",
        dataLabels: {
          enabled: false
        }
      }
    },
    colors: ["#38D6BE", "#3E8CFF"],
    series: [
      {
        name: "OA gửi",
        data: [0, 0, 0, 0, 0, 3, 1]
      },
      {
        name: "Customer gửi",
        data: [1, 0, 6, 1, 0, 0, 3]
      }
    ]
  };
  const chartComponentRef = useRef(null);
  return (
    <MainCard sx={{ mt: 5 }}>
      <Typography variant="h5" sx={{ color: theme.palette.primary["dark"] }}>
        {t("Messages Chart")}
      </Typography>
      <HighchartsReact highcharts={Highcharts} options={chartOptions} ref={chartComponentRef} />;
    </MainCard>
  );
};

const OAFollowChart = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const chartOptions = {
    chart: {
      type: "column"
    },
    title: {
      text: "",
      align: "left"
    },
    xAxis: {
      categories: ["02-08", "03-08", "04-08", "05-08", "06-08", "07-08", "08-08"]
    },
    yAxis: {
      min: 0,
      title: {
        text: t("Followers")
      },
      stackLabels: {
        enabled: true
      }
    },
    legend: {
      align: "left",
      x: 1000,
      verticalAlign: "top",
      y: 70,
      floating: true,
      backgroundColor: Highcharts.defaultOptions.legend?.backgroundColor || "white",
      borderColor: "#CCC",
      borderWidth: 1,
      shadow: false
    },
    plotOptions: {
      column: {
        stacking: "normal",
        dataLabels: {
          enabled: false
        }
      }
    },
    colors: ["#38D6BE", "#3E8CFF"],
    series: [
      {
        name: "Follow",
        data: [0, 0, 0, 0, 0, 3, 1]
      },
      {
        name: "Unfollow",
        data: [1, 0, 6, 1, 0, 0, 3]
      }
    ]
  };
  const chartComponentRef = useRef(null);
  return (
    <MainCard sx={{ mt: 5 }}>
      <Typography variant="h5" sx={{ color: theme.palette.primary["dark"] }}>
        {t("Follower Chart")}
      </Typography>
      <HighchartsReact highcharts={Highcharts} options={chartOptions} ref={chartComponentRef} />;
    </MainCard>
  );
};

const ZnsDailyQuotaOverview = ({ ZNSMetricData }) => {
  const theme = useTheme();
  const { t } = useTranslation();

  const dailyQuota = ZNSMetricData?.dailyQuota || 0;
  const xAxis = [0, 500, 2000, 5000, 10000, 20000, 50000, 100000, 500000];
  const activeStep = xAxis.reduce((total, item) => (dailyQuota >= item ? total + 1 : total), 0);

  return (
    <Card sx={{ mt: 5, padding: 0, boxShadow: "inherit", border: "1px solid", borderColor: "#e6ebf1" }}>
      <Accordion>
        <AccordionSummary aria-controls="panel1-content" id="panel1-header">
          <Box sx={{ width: "100%" }}>
            <Typography variant="h5" sx={{ color: theme.palette.primary["dark"], pb: 4 }}>
              {t("Daily Quota")}
            </Typography>
            <Stepper sx={{ mb: 2 }} alternativeLabel activeStep={activeStep - 1} connector={<QontoConnector />}>
              {xAxis.map((label, index) => (
                <Step key={label}>
                  <StepLabel StepIconComponent={QontoStepIcon} sx={{ position: "relative" }}>
                    {activeStep - 1 === index && (
                      <Typography
                        variant="span"
                        sx={{
                          width: "100%",
                          textAlign: "center",
                          textWrap: "nowrap",
                          color: theme.palette.primary["dark"],
                          position: "absolute",
                          fontSize: "10px",
                          top: "-20px",
                          left: "0"
                        }}
                      >
                        {t("Current Value")}
                      </Typography>
                    )}
                    {`${label}`}
                  </StepLabel>
                </Step>
              ))}
            </Stepper>
            <Typography sx={{ paddingBottom: 2, textAlign: "center", fontWeight: 700 }}>{t("Daily Quota")}</Typography>
          </Box>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container direction="row" justifyContent="space-around" alignItems="center" spacing={2}>
            <Grid item xs={12} sm={12} md={6} lg={6}>
              <NumberCard title={t("Oa 7 day Quality")} count={t(checkValue(ZNSMetricData?.oa7dayQuality))} />
            </Grid>
            <Grid item xs={12} sm={12} md={6} lg={6}>
              <NumberCard title={t("Oa Current Quality")} count={t(checkValue(ZNSMetricData?.oaCurrentQuality))} />
            </Grid>
          </Grid>
        </AccordionDetails>
      </Accordion>
    </Card>
  );
};

const ZnsPromotionOverview = ({ ZNSMetricData }) => {
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <MainCard sx={{ mt: 5 }}>
      <Typography variant="h5" sx={{ color: theme.palette.primary["dark"] }}>
        {t("Promotion Quota")}
      </Typography>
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
        sx={{
          pt: 2
        }}
      >
        <Grid item xs={12} sm={12} md={4} lg={4}>
          <NumberCard title={t("Current Month Quota")} count={ZNSMetricData?.monthlyPromotionQuota || 0} />
        </Grid>
        <Grid item xs={12} sm={12} md={4} lg={4}>
          <NumberCard title={t("Current Month Remaining")} count={ZNSMetricData?.remainingMonthlyPromotionQuota || 0} />
        </Grid>
        <Grid item xs={12} sm={12} md={4} lg={4}>
          <NumberCard title={t("Esitimate Next Month Quota")} count={ZNSMetricData?.estimatedNextMonthPromotionQuota || 0} />
        </Grid>
      </Grid>
    </MainCard>
  );
};

const ZnsTemplateLevelOverview = ({ ZNSMetricData }) => {
  const theme = useTheme();
  const { t } = useTranslation();

  const level = ZNSMetricData?.level;

  return (
    <MainCard sx={{ mt: 5 }}>
      <Typography variant="h5" sx={{ color: theme.palette.primary["dark"] }}>
        {t("Content Level")}
      </Typography>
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
        sx={{
          pt: 2
        }}
      >
        <Grid item xs={12} sm={12} md={4} lg={4}>
          <ZnsTemplateLevelCard title={t("Level 1")} description={t("Transaction, OTP")} icon={<ReceiptLongIcon />} active={level > 0} />
        </Grid>
        <Grid item xs={12} sm={12} md={4} lg={4}>
          <ZnsTemplateLevelCard title={t("Level 2")} description={t("Take care")} icon={<SupportAgentIcon />} active={level > 1} />
        </Grid>
        <Grid item xs={12} sm={12} md={4} lg={4}>
          <ZnsTemplateLevelCard title={t("Level 3")} description={t("Promotion")} icon={<CardGiftcardIcon />} active={level > 2} />
        </Grid>
      </Grid>
    </MainCard>
  );
};
const ZnsTemplateLevelCard = ({ title, description, icon, active }) => {
  const theme = useTheme();
  const { t } = useTranslation();

  // TODO: beautiful this card and highlight if this card level is active, show that we reached this level
  return (
    <Card
      contentSX={{ p: 2.25 }}
      sx={{
        p: "16px !important",
        border: "1px solid ",
        borderColor: active ? theme.palette.primary["light"] : theme.palette.grey.A800,
        boxShadow: "none",
        borderRadius: 4
      }}
    >
      <Stack spacing={0.5} color={active && theme.palette.primary["dark"]}>
        {icon}
        <Typography variant="h4">{title}</Typography>
        <Typography variant="h6">{description}</Typography>
      </Stack>
    </Card>
  );
};
const ZnsMessageChart = ({ ZNSMessageData, theme, t, params }) => {
  const convertData = Array.isArray(ZNSMessageData)
    ? ZNSMessageData.map((item) => ({
        msgId: item.msgId,
        status: item.status,
        date: formatDateString(item.send_time)
      }))
    : [];

  const categories = ZNSMessageData ? [...new Set(convertData.map((item) => item.date))] : [];
  let successMessageData = [];
  let successMessageDataIndex = 0;
  let failMessageData = [];
  let failMessageDataIndex = 0;

  categories.forEach((date) => {
    const countSuccessZNSMessageData = convertData.reduce((total, item) => {
      const count = item.date === date && item.status === "success" ? 1 : 0;
      return total + count;
    }, 0);
    successMessageData[successMessageDataIndex] = countSuccessZNSMessageData;
    successMessageDataIndex++;
    const countFailZNSMessageData = convertData.reduce((total, item) => {
      const count = item.date === date && item.status === "fail" ? 1 : 0;
      return total + count;
    }, 0);
    failMessageData[failMessageDataIndex] = countFailZNSMessageData;
    failMessageDataIndex++;
  });
  const chartOptions = {
    chart: {
      type: "column"
    },
    title: {
      text: "",
      align: "left"
    },
    xAxis: {
      categories: [...(categories || [])]
    },
    yAxis: {
      min: 0,
      title: {
        text: t("Message Number")
      },
      stackLabels: {
        enabled: true
      }
    },
    legend: {
      align: "left",
      x: 1000,
      verticalAlign: "top",
      y: 70,
      floating: true,
      backgroundColor: Highcharts.defaultOptions.legend?.backgroundColor || "white",
      borderColor: "#CCC",
      borderWidth: 1,
      shadow: false
    },
    plotOptions: {
      column: {
        stacking: "normal",
        dataLabels: {
          enabled: false
        }
      }
    },
    credits: {
      enabled: false
    },
    colors: ["#38D6BE", "#3E8CFF"],
    series: [
      {
        name: t("Success"),
        data: [...successMessageData]
      },
      {
        name: t("Failed"),
        data: [...failMessageData]
      }
    ],
    ...(!(successMessageData.length > 0 && failMessageData.length > 0) && noDataColumnChartOption(t))
  };
  const chartComponentRef = useRef(null);
  return (
    <MainCard sx={{ mt: 5 }}>
      <Typography variant="h5" sx={{ color: theme.palette.primary["dark"] }}>
        {t("Messages Chart")}
      </Typography>
      <HighchartsReact highcharts={Highcharts} options={chartOptions} ref={chartComponentRef} />
    </MainCard>
  );
};

const ZnsDashboard = () => {
  const { t } = useTranslation();
  const [value, setValue] = useState("today");
  const [znsMetricData, setZnsMetricData] = useState([]);
  const [znsMessageData, setZnsMessageData] = useState([]);
  const theme = useTheme();
  const { oa } = useSelector((state) => state.oa);
  const [startDate, setStartDate] = useState(getStartOfToday());
  const [endDate, setEndDate] = useState(getToday());
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);
  const params = useParams();

  const onChangeStartDate = (value) => {
    const selected = new Date(value).getTime();
    if (selected > endDate) setEndDate("");
    setStartDate(new Date(value).getTime());
  };

  const onChangeEndDate = (value) => {
    setEndDate(new Date(value).getTime());
  };

  useEffect(() => {
    switch (value) {
      case "today": {
        setStartDate(getStartOfToday());
        setEndDate(getToday());
        break;
      }
      case "7daysago": {
        setStartDate(getSevenDayFromToday());
        setEndDate(getToday());
        break;
      }
      case "1monthago": {
        setStartDate(getAMonthFromToday());
        setEndDate(getToday());
        break;
      }
      case "3monthsago": {
        setStartDate(getThreeMonthFromToday());
        setEndDate(getToday());
        break;
      }
    }
  }, [value]);

  useEffect(() => {
    setLoading(true);
    const getZNSMetricData = async () => {
      const response = await apiClient.get(`/oas/reports/get-oa-zns-metrics?oaId=${oa?.id}`);
      if (response.code === RESPONSE_STATUS_OK) {
        setZnsMetricData(response.data.oaReport);
        setLoading(false);
      } else {
        // navigate("/500");
      }
    };
    oa && getZNSMetricData();
  }, [oa]);

  useEffect(() => {
    const getZNSMessageData = async () => {
      if (startDate > endDate) return;
      const response = await apiClient.get(`/oas/reports/get-oa-zns-message-chart?oaId=${oa?.id}&from=${startDate}&to=${endDate}`);
      if (response.code === RESPONSE_STATUS_OK) {
        setZnsMessageData(response.data.oaReport);
      } else {
        // navigate("/500");
      }
    };
    oa && getZNSMessageData();
  }, [oa, startDate, endDate]);

  return (
    <>
      <OrgPageHeader title="ZNS Dashboard" subTitle="Comprehensive overview of key metrics, activities, and data" />

      <ZnsDailyQuotaOverview ZNSMetricData={znsMetricData} />

      <ZnsPromotionOverview ZNSMetricData={znsMetricData} />

      <ZnsTemplateLevelOverview ZNSMetricData={znsMetricData} />

      <Card sx={{ padding: 2, mt: 3, borderRadius: "16px", boxShadow: "inherit", border: "1px solid", borderColor: "#e6ebf1" }}>
        <Stack direction={"row"} columnGap={1} alignItems={"center"}>
          <Select value={value} sx={{ border: "none" }} onChange={(e) => setValue(e.target.value)}>
            <MenuItem value={"today"}>{t("In day")}</MenuItem>
            <MenuItem value={"7daysago"}>{t("7 days ago")}</MenuItem>
            <MenuItem value={"1monthago"}>{t("1 month ago")}</MenuItem>
            <MenuItem value={"3monthsago"}>{t("3 months ago")}</MenuItem>
          </Select>
          <BasicDateTimePicker value={dayjs(startDate)} onChange={onChangeStartDate} label={t("From")} />
          -
          <BasicDateTimePicker minDate={startDate && dayjs(startDate)} value={dayjs(endDate)} onChange={onChangeEndDate} label={t("To")} />
        </Stack>
      </Card>

      <ZnsMessageChart ZNSMessageData={znsMessageData} theme={theme} t={t} params={params} />

      {/* TODO: Improve this UI filter, this filter will affect to all number in this screen include metrics, overall, ..  */}
      {/* <Stack direction={"row"} columnGap={1} sx={{mt: 10}}>
        <Select value={value} sx={{ marginBottom: 2, border: "none" }} onChange={(e) => setValue(e.target.value)}>
          <MenuItem value={"value"}>
            Tất cả
          </MenuItem>
          <MenuItem value={"week"}>Trong tuần</MenuItem>
        </Select>
        <BasicDateTimePicker label="Từ ngày - Đến ngày" />
      </Stack>
      
      <OAMetrics/>

      <OAMessageChart/>

      <OAFollowChart/> */}

      {/* <Stack direction={"row"} columnGap={1} justifyContent={"space-between"} sx={{ paddingBottom: 2 }}>
        <StaticCard label={"Tổng số tin gửi"} number={15} color={"#40A236"}></StaticCard>
        <StaticCard label={"Tin gửi tính phí"} number={15} color={"#51DAC5"}></StaticCard>
        <StaticCard label={"Tin gửi không tính phí"} number={15} color={"#3C8CFF"}></StaticCard>
        <StaticCard label={"Tin gửi thành công"} number={15} color={"#52B649"}></StaticCard>
        <StaticCard label={"Tin gửi thất bại"} number={15} color={"#D41211"}></StaticCard>
      </Stack> */}

      {/* <Card sx={{ padding: 2, marginBottom: 2 }}>
        <Typography variant="h5" sx={{ color: theme.palette.primary["dark"] }}>
          Sản lượng gửi tin
        </Typography>
        <ColumnChart></ColumnChart>
      </Card> */}
      {/* <Card sx={{ padding: 2, marginBottom: 2 }}>
        <Typography variant="h5" sx={{ color: theme.palette.primary["dark"] }}>
          Kết quả gửi tin
        </Typography>
        <ColumnChart options={totalOptions}></ColumnChart>
      </Card>
      <Card sx={{ padding: 2 }}>
        <Typography variant="h5" sx={{ color: theme.palette.primary["dark"] }}>
          Thoongs kee lichj suwr lys do
        </Typography>
        <PieChart></PieChart>
      </Card> */}
      <BasicBackdrop open={loading} />
    </>
  );
};

export default ZnsDashboard;
