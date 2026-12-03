import { useRef, useState, useEffect, useCallback } from "react";
// material-ui
import PaidIcon from "@mui/icons-material/Paid";
import { Card, Grid, MenuItem, Select, Stack, Typography } from "@mui/material";
// project import
// assets
import BasicDateTimePicker from "@/components/BasicTimeDatePicker";
import ColumnChart, { defaultOptions } from "@/components/chart/column";
import { useTheme } from "@emotion/react";
import PieChart from "@/components/chart/pie";
import OrgPageHeader from "@/components/cards/OrgPageHeader";
import NumberCard from "@/components/core/statistic/NumberCard";
import { useTranslation } from "react-i18next";
import MainCard from "@/components/MainCard";
import * as Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import apiClient from "@/js/core/ApiClient";
import { RESPONSE_STATUS_OK } from "@/js/Constant";
import BasicDatePicker from "@/components/core/BasicDatePicker";
import {
  formatDateString,
  getAMonthFromToday,
  getEndOfToday,
  getSevenDayFromToday,
  getStartOfToday,
  getThreeMonthFromToday,
  getToday
} from "@/utils/datetime";
import dayjs from "dayjs";
import { useParams } from "react-router";
import { convertAudioToFormattedText, noDataChartOption, noDataColumnChartOption } from "@/utils/convert";
import NoDataToDisplay from "highcharts/modules/no-data-to-display";
import { useSelector } from "react-redux";
import BasicBackdrop from "@/components/core/BasicBackdrop";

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

const OAMetrics = ({ oaMetrics, totalFollowers, t }) => {
  // TODO: get data from redux
  const totalFollower = oaMetrics?.totalFollowers;
  const totalUserSentToOA = oaMetrics?.totalUsersSentToOA;
  const totalMessage = oaMetrics?.totalMessages;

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
        sx={{ mt: 10 }}
      >
        <Grid item xs={12} sm={12} md={4} lg={4}>
          <NumberCard title={t("Total followers")} count={totalFollower || 0} />
        </Grid>
        <Grid item xs={12} sm={12} md={4} lg={4}>
          <NumberCard title={t("Total users sent to OA")} count={totalUserSentToOA || 0} />
        </Grid>
        <Grid item xs={12} sm={12} md={4} lg={4}>
          <NumberCard title={t("Total messages")} count={totalMessage || 0} />
        </Grid>
      </Grid>
    </>
  );
};

const OAMessageChart = ({ messageChartData, t, theme }) => {
  const convertData =
    Array.isArray(messageChartData) && messageChartData.length > 0
      ? messageChartData.map((item) => ({
          msgId: item.msgId,
          type: item.type,
          date: formatDateString(item.timestamp)
        }))
      : [];

  const categories = messageChartData ? [...new Set(convertData.map((item) => item.date))] : [];
  let userData = [];
  let userDataIndex = 0;
  

  categories.forEach((date) => {
    const countMessageChartData = convertData.reduce((total, item) => {
      const count = item.date === date && item.type === "user_send" ? 1 : 0;
      return total + count;
    }, 0);
    userData[userDataIndex] = countMessageChartData;
    userDataIndex++;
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
    credits: {
      enabled: false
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
        name: t("Customer Sent"),
        data: [...userData]
      }
    ],
    ...(userData.length === 0 && noDataColumnChartOption(t))
  };
  return (
    <MainCard sx={{ mt: 5 }}>
      <Typography variant="h5" sx={{ color: theme.palette.primary["dark"] }}>
        {t("Messages Chart")}
      </Typography>
      <HighchartsReact highcharts={Highcharts} options={chartOptions} />
    </MainCard>
  );
};

const OAFollowChart = ({ followerChartData, t, theme }) => {
  const convertData =
    Array.isArray(followerChartData) && followerChartData.length > 0
      ? followerChartData.map((item) => ({
          msgId: item.msgId,
          type: item.type,
          date: formatDateString(item.timestamp)
        }))
      : [];

  const categories = followerChartData ? [...new Set(convertData.map((item) => item.date))] : [];
  let followData = [];
  let followDataIndex = 0;
  let unfollowData = [];
  let unfollowDataIndex = 0;

  categories.forEach((date) => {
    const countUnfollowData = convertData.reduce((total, item) => {
      const count = item.date === date && item.type === "unfollow" ? 1 : 0;
      return total + count;
    }, 0);
    const countFollowData = convertData.reduce((total, item) => {
      const count = item.date === date && item.type === "follow" ? 1 : 0;
      return total + count;
    }, 0);
    followData[followDataIndex] = countFollowData;
    followDataIndex++;
    unfollowData[unfollowDataIndex] = countUnfollowData;
    unfollowDataIndex++;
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
    credits: {
      enabled: false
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
        data: [...(followData || [])]
      },
      {
        name: "Unfollow",
        data: [...(unfollowData || [])]
      }
    ],
    ...(!(followData.length > 0 && unfollowData.length > 0) && noDataColumnChartOption(t))
  };
  return (
    <MainCard sx={{ mt: 5 }}>
      <Typography variant="h5" sx={{ color: theme.palette.primary["dark"] }}>
        {t("Follower Chart")}
      </Typography>
      <HighchartsReact highcharts={Highcharts} options={chartOptions} />
    </MainCard>
  );
};

const OAMessageEventChart = ({ messageEventData, t, theme }) => {
  const count = messageEventData && Object.keys(messageEventData).reduce((total, item) => messageEventData[item] + total, 0);

  const data =
    messageEventData &&
    Object.keys(messageEventData)
      .filter((item) => messageEventData[item])
      .map((item) => ({
        name: t(convertAudioToFormattedText(item)),
        y: messageEventData[item],
        drilldown: item
      }));
  const chartOptions = {
    chart: {
      type: "pie"
    },
    title: {
      text: ""
    },

    accessibility: {
      announceNewData: {
        enabled: true
      }
    },

    plotOptions: {
      series: {
        borderRadius: 5,
        dataLabels: [
          {
            enabled: true,
            distance: 15,
            format: "{point.name}"
          },
          {
            enabled: true,
            distance: "-30%",
            filter: {
              property: "percentage",
              operator: ">",
              value: 5
            },
            format: "{point.y:f}",
            style: {
              fontSize: "0.9em",
              textOutline: "none"
            }
          }
        ]
      }
    },
    credits: {
      enabled: false
    },
    series: [
      {
        name: "Message type",
        colorByPoint: true,
        data: data
      }
    ],
    ...(!count && noDataChartOption())
  };

  return (
    <MainCard sx={{ mt: 5 }}>
      <Typography variant="h5" sx={{ color: theme.palette.primary["dark"] }}>
        {t("Message type")}
      </Typography>
      <HighchartsReact highcharts={Highcharts} options={chartOptions} />;
    </MainCard>
  );
};

const OADashboard = () => {
  const { t } = useTranslation();
  const [value, setValue] = useState("today");
  const [oaMetrics, setOaMetrics] = useState([]);
  const [messageChartData, setMessageChartData] = useState([]);
  const [followerChartData, setFollowerChartData] = useState([]);
  const [messageEventData, setMessageEventData] = useState([]);
  const [loading, setLoading] = useState(false);
  const theme = useTheme();
  const { oa } = useSelector((state) => state.oa);

  const [startDate, setStartDate] = useState(getStartOfToday());
  const [endDate, setEndDate] = useState(getToday());

  const onChangeStartDate = (value) => {
    const selected = new Date(value).getTime();
    if (selected > endDate) setEndDate("");
    setStartDate(new Date(value).getTime());
  };

  const onChangeEndDate = (value) => {
    setEndDate(new Date(value).getTime());
  };

  const changeFilter = (value) => {
    switch (value) {
      case "today": {
        setStartDate(getStartOfToday());
        setEndDate(getToday());
        setValue(value);
        break;
      }
      case "7daysago": {
        setStartDate(getSevenDayFromToday());
        setEndDate(getToday());
        setValue(value);
        break;
      }
      case "1monthago": {
        setStartDate(getAMonthFromToday());
        setEndDate(getToday());
        setValue(value);
        break;
      }
      case "3monthsago": {
        setStartDate(getThreeMonthFromToday());
        setEndDate(getToday());
        setValue(value);
        break;
      }
    }
  };

  const getOAMetrics = async () => {
    const response = apiClient.get(`/oas/reports/get-oa-metrics?oaId=${oa?.id}&from=${startDate}&to=${endDate}`);
    if (response.code === RESPONSE_STATUS_OK) {
      return response.data.oaReport;
    } else {
      return [];
    }
  };

  const getMessageChart = async () => {
    const response = apiClient.get(`/oas/reports/get-oa-message-chart?oaId=${oa?.id}&from=${startDate}&to=${endDate}`);
    if (response.code === RESPONSE_STATUS_OK) {
      return response.data.oaReport;
    } else {
      return [];
    }
  };

  const getFollowerChart = async () => {
    const response = apiClient.get(`/oas/reports/get-oa-follow-chart?oaId=${oa?.id}&from=${startDate}&to=${endDate}`);
    if (response.code === RESPONSE_STATUS_OK) {
      return response.data.oaReport;
    } else {
      return [];
    }
  };

  const getMessageEvent = async () => {
    const response = await apiClient.get(`/oas/reports/get-oa-message-event-chart?oaId=${oa?.id}&from=${startDate}&to=${endDate}`);
    if (response.code === RESPONSE_STATUS_OK) {
      return response.data.oaReport;
    } else {
      return [];
    }
  };

  useEffect(() => {
    setLoading(true);
    const getOAMetrics = async () => {
      if (startDate > endDate) return;
      const response = await apiClient.get(`/oas/reports/get-oa-metrics?oaId=${oa?.id}&from=${startDate}&to=${endDate}`);
      if (response.code === RESPONSE_STATUS_OK) {
        setOaMetrics(response.data.oaReport);
      } else {
        // navigate("/500");
      }
    };
    const getMessageChart = async () => {
      if (startDate > endDate) return;
      const response = await apiClient.get(`/oas/reports/get-oa-message-chart?oaId=${oa?.id}&from=${startDate}&to=${endDate}`);
      if (response.code === RESPONSE_STATUS_OK) {
        setMessageChartData(response.data.oaReport);
      } else {
        // navigate("/500");
      }
    };
    const getFollowerChart = async () => {
      if (startDate > endDate) return;
      const response = await apiClient.get(`/oas/reports/get-oa-follow-chart?oaId=${oa?.id}&from=${startDate}&to=${endDate}`);
      if (response.code === RESPONSE_STATUS_OK) {
        setFollowerChartData(response.data.oaReport);
      } else {
        // navigate("/500");
      }
    };
    const getMessageEvent = async () => {
      if (startDate > endDate) return;
      const response = await apiClient.get(`/oas/reports/get-oa-message-event-chart?oaId=${oa?.id}&from=${startDate}&to=${endDate}`);
      if (response.code === RESPONSE_STATUS_OK) {
        setMessageEventData(response.data.oaReport);
        setLoading(false);
      } else {
        // navigate("/500");
      }
    };
    if (startDate > endDate) return;
    oa && getOAMetrics();
    oa && getMessageChart();
    oa && getFollowerChart();
    oa && getMessageEvent();
  }, [oa, startDate, endDate]);

  return (
    <>
      <OrgPageHeader title="OA Dashboard" subTitle="Comprehensive overview of key metrics, activities, and data" />

      {/*Filters: today, 7 days ago, 1 month ago, 3 months ago*/}
      {/* TODO: Improve this UI filter, this filter will affect to all number in this screen include metrics, overall, ..  */}
      <Card
        sx={{ padding: 2, marginBottom: 2, mt: 2, borderRadius: "16px", boxShadow: "inherit", border: "1px solid", borderColor: "#e6ebf1" }}
      >
        <Stack direction={"row"} columnGap={1} alignItems={"center"}>
          <Select value={value} sx={{ border: "none" }} onChange={(e) => changeFilter(e.target.value)}>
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
      <OAMetrics oaMetrics={oaMetrics} t={t} theme={theme} />

      <OAMessageChart messageChartData={messageChartData} t={t} theme={theme} />

      <OAMessageEventChart messageEventData={messageEventData} t={t} theme={theme} />

      <OAFollowChart followerChartData={followerChartData} t={t} theme={theme} />
      <BasicBackdrop open={loading} />
    </>
  );
};

export default OADashboard;
