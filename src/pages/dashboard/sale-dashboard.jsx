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

const SaleMetrics = ({ saleMetrics, t }) => {
  
  const totalOders = saleMetrics?.totalOrders;
  const totalCustomers = saleMetrics?.totalCustomers;
  const totalRevenue = saleMetrics?.totalRevenue;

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
          <NumberCard title={t("Total orders")} count={totalOders || 0} />
        </Grid>
        <Grid item xs={12} sm={12} md={4} lg={4}>
          <NumberCard title={t("Total ordered customers")} count={totalCustomers || 0} />
        </Grid>
        <Grid item xs={12} sm={12} md={4} lg={4}>
          <NumberCard title={t("Expected revenue")} count={totalRevenue || 0} />
        </Grid>
      </Grid>
    </>
  );
};

const SaleOrderChart = ({ saleOrderChartData, t, theme }) => {
  // Map the chart data and format it with date and status
  const convertData =
    Array.isArray(saleOrderChartData) && saleOrderChartData.length > 0
      ? saleOrderChartData.map((item) => ({
          id: item.id,
          status: item.status,
          date: formatDateString(item.timestamp), // Ensure formatted dates
        }))
      : [];

  // Extract unique dates (categories) for the X-axis
  const categories = saleOrderChartData ? [...new Set(convertData.map((item) => item.date))] : [];

  // Define statuses and their colors
  const statuses = [
    { key: "pending", color: "#FFDD57" },
    { key: "confirmed", color: "#57FFDD" },
    { key: "processing", color: "#578CFF" },
    { key: "completed", color: "#38D6BE" },
    { key: "cancelled", color: "#FF5757" },
    { key: "deleted", color: "#A3A3A3" },
  ];

  // Generate series data for each status
  const seriesData = statuses.map((status) => {
    const data = categories.map((date) => {
      return convertData.reduce((total, item) => {
        return item.date === date && item.status === status.key ? total + 1 : total;
      }, 0);
    });
    return {
      name: t(status.key.charAt(0).toUpperCase() + status.key.slice(1)), // Translate and capitalize
      data,
      color: status.color,
    };
  });

  // Highcharts options
  const chartOptions = {
    chart: {
      type: "column",
    },
    title: {
      text: "",
      align: "left",
    },
    xAxis: {
      categories: [...(categories || [])],
      title: {
        text: t("Date"),
      },
    },
    yAxis: {
      min: 0,
      title: {
        text: t("Orders"),
      },
      stackLabels: {
        enabled: true,
      },
    },
    legend: {
      align: "right",
      verticalAlign: "top",
      floating: true,
      backgroundColor: Highcharts.defaultOptions.legend?.backgroundColor || "white",
      borderColor: "#CCC",
      borderWidth: 0.4,
      shadow: false,
    },
    credits: {
      enabled: false,
    },
    plotOptions: {
      column: {
        stacking: "normal", // Enable stacking
        dataLabels: {
          enabled: true, // Enable data labels
        },
      },
    },
    colors: statuses.map((status) => status.color),
    series: seriesData, // Include series for each status
    ...(seriesData.every((series) => series.data.every((value) => value === 0)) && noDataColumnChartOption(t)), // Handle no data
  };

  return (
    <MainCard sx={{ mt: 5 }}>
      <Typography variant="h5" sx={{ color: theme.palette.primary.dark, mb: 5}}>
        {t("Orders Chart")}
      </Typography>
      <HighchartsReact highcharts={Highcharts} options={chartOptions} />
    </MainCard>
  );
};


const SaleCustomerChart = ({ followerChartData, t, theme }) => {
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
        text: t("Customers")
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
        {t("Sale Customer Chart")}
      </Typography>
      <HighchartsReact highcharts={Highcharts} options={chartOptions} />
    </MainCard>
  );
};

const SaleRevenueChart = ({ followerChartData, t, theme }) => {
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
          text: t("Revenue")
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
          {t("Sale Revenue Chart")}
        </Typography>
        <HighchartsReact highcharts={Highcharts} options={chartOptions} />
      </MainCard>
    );
};



const SaleOrderProductCategoryChart = ({ orderItemsCategoryData, t, theme }) => {
    const categoryData = orderItemsCategoryData?.category
    const count = categoryData && Object.keys(categoryData).reduce((total, item) => categoryData[item] + total, 0);
    const data =
      categoryData &&
      Object.keys(categoryData)
        .filter((item) => categoryData[item])
        .map((item) => ({
          name: t(convertAudioToFormattedText(item)),
          y: categoryData[item],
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
          name: t("Items Count"),
          colorByPoint: true,
          data: data
        }
      ],
      ...(!count && noDataChartOption())
    };
  
    return (
      <MainCard sx={{ mt: 5 }}>
        <Typography variant="h5" sx={{ color: theme.palette.primary["dark"] }}>
          {t("Ordered Product Category")}
        </Typography>
        <HighchartsReact highcharts={Highcharts} options={chartOptions} />
      </MainCard>
    );
};

const SaleOrderProductSubCategoryChart = ({ orderItemsCategoryData, t, theme }) => {
  const subCategory = orderItemsCategoryData?.subCategory
  const count = subCategory && Object.keys(subCategory).reduce((total, item) => subCategory[item] + total, 0);
  const data =
    subCategory &&
    Object.keys(subCategory)
      .filter((item) => subCategory[item])
      .map((item) => ({
        name: t(convertAudioToFormattedText(item)),
        y: subCategory[item],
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
        name: t("Items Count"),
        colorByPoint: true,
        data: data
      }
    ],
    ...(!count && noDataChartOption())
  };

  return (
    <MainCard sx={{ mt: 5 }}>
      <Typography variant="h5" sx={{ color: theme.palette.primary["dark"] }}>
        {t("Ordered Product SubCategory")}
      </Typography>
      <HighchartsReact highcharts={Highcharts} options={chartOptions} />
    </MainCard>
  );
};

const SaleOrderSkuChart = ({ saleOrderChartData, t, theme }) => {
  const convertData = saleOrderChartData.map((item) => ({
    date: formatDateString(item.timestamp),
    skuCounts: item.skuCounts,
  }));

  // Extract unique dates for X-axis
  const categories = [...new Set(convertData.map((item) => item.date))];

  // Extract unique SKUs
  const skus = [...new Set(convertData.flatMap((item) => Object.keys(item.skuCounts)))];

  // Generate series data for each SKU
  const seriesData = skus.map((sku) => {
    const data = categories.map((date) => {
      // Aggregate counts of the current SKU for the current date
      return convertData.reduce((total, item) => {
        return item.date === date && item.skuCounts[sku] ? total + item.skuCounts[sku] : total;
      }, 0);
    });
    return {
      name: sku, // SKU name
      data,
    };
  });

  // Highcharts options
  const chartOptions = {
    chart: {
      type: "column",
    },
    title: {
      text: "",
      align: "left",
    },
    xAxis: {
      categories, // Dates as X-axis categories
      title: {
        text: t("Date"),
      },
    },
    yAxis: {
      min: 0,
      title: {
        text: t("Orders"),
      },
      stackLabels: {
        enabled: true, // Show total counts on top of each stack
        style: {
          fontWeight: "bold",
          color: theme.palette.text.primary,
        },
      },
    },
    legend: {
      align: "right",
      verticalAlign: "top",
      floating: true,
      backgroundColor: Highcharts.defaultOptions.legend?.backgroundColor || "white",
      borderColor: "#CCC",
      borderWidth: 0.4,
      shadow: false,
    },
    credits: {
      enabled: false,
    },
    plotOptions: {
      column: {
        stacking: "normal", // Stack the columns for each date
        dataLabels: {
          enabled: true, // Show data labels for each SKU count
        },
      },
    },
    colors: Highcharts.getOptions().colors, // Use default Highcharts colors
    series: seriesData,
  };

  return (
    <MainCard sx={{ mt: 5 }}>
      <Typography variant="h5" sx={{ color: theme.palette.primary.dark, mb: 5 }}>
        {t("Orders Chart by SKU")}
      </Typography>
      <HighchartsReact highcharts={Highcharts} options={chartOptions} />
    </MainCard>
  );
};

// Helper function to assign colors based on status
const getStatusColor = (status) => {
  switch (status) {
    case "pending":
      return "#FFDD57";
    case "confirmed":
      return "#57FFDD";
    case "processing":
      return "#578CFF";
    case "completed":
      return "#38D6BE";
    case "cancelled":
      return "#FF5757";
    case "deleted":
      return "#A3A3A3";
    default:
      return "#000000";
  }
};
const SaleOrderRevenueChart = ({ saleOrderChartData, t, theme }) => {
  // Convert and organize data
  const convertData =
    Array.isArray(saleOrderChartData) && saleOrderChartData.length > 0
      ? saleOrderChartData.map((item) => ({
          id: item.id,
          status: item.status,
          date: new Date(item.timestamp).toLocaleDateString(), // Format to date
          totalPrice: parseFloat(item.totalPrice), // Convert to float
        }))
      : [];

  // Extract unique statuses (categories) for the X-axis
  const categories = saleOrderChartData
    ? [...new Set(convertData.map((item) => item.status))]
    : [];

  // Define series data for each status
  const seriesData = categories.map((status) => {
    const data = convertData.map((item) => {
      // Filter and sum totalPrice for each status
      return item.status === status ? item.totalPrice : 0;
    });

    // Sum up prices per status per timestamp
    const summedData = data.reduce((acc, price, index) => {
      const timestamp = convertData[index].date;
      if (!acc[timestamp]) acc[timestamp] = 0;
      acc[timestamp] += price;
      return acc;
    }, {});

    // Map the summed data into an array that Highcharts can use
    const finalData = Object.keys(summedData).map((timestamp) => ({
      x: new Date(timestamp).getTime(),
      y: summedData[timestamp],
    }));

    return {
      name: t(status.charAt(0).toUpperCase() + status.slice(1)), // Capitalize status name
      data: finalData,
      color: getStatusColor(status),
    };
  });

  // Highcharts options
  const chartOptions = {
    chart: {
      type: "column",
    },
    title: {
      text: "",
      align: "left",
    },
    xAxis: {
      type: "datetime",
      title: {
        text: t("Datetime"),
      },
    },
    yAxis: {
      min: 0,
      title: {
        text: t("Revenue"),
      },
      stackLabels: {
        enabled: true,
      },
    },
    legend: {
      align: "right",
      verticalAlign: "top",
      floating: true,
      backgroundColor: Highcharts.defaultOptions.legend?.backgroundColor || "white",
      borderColor: "#CCC",
      borderWidth: 0.4,
      shadow: false,
    },
    credits: {
      enabled: false,
    },
    plotOptions: {
      column: {
        stacking: "normal",
        dataLabels: {
          enabled: true,
        },
      },
    },
    colors: categories.map((status) => getStatusColor(status)),
    series: seriesData, // Include series for each status
  };

  

  return (
    <MainCard sx={{ mt: 5 }}>
      <Typography variant="h5" sx={{ color: theme.palette.primary.dark, marginBottom: 5 }}>
          {t("Sale Revenue Chart")}
        </Typography>
        <HighchartsReact highcharts={Highcharts} options={chartOptions} />
    </MainCard>
  );
};


const SaleDashboard = () => {
  const { t } = useTranslation();
  const [value, setValue] = useState("today");
  const [saleMetrics, setSaleMetrics] = useState(null);
  const [orderChartData, setOrderChartData] = useState([]);
  const [orderItemsCategoryData, setOrderItemsCategoryData] = useState(null);

  const [messageChartData, setMessageChartData] = useState([]);
  const [followerChartData, setFollowerChartData] = useState([]);
  const [messageEventData, setMessageEventData] = useState([]);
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

  

  

  useEffect(() => {
    const getSaleMetrics = async () => {
      if (startDate > endDate) return;
      const response = await apiClient.get(`/sales/reports/metrics?oaId=${oa?.id}&from=${startDate}&to=${endDate}`);
      if (response.code === RESPONSE_STATUS_OK) {
        setSaleMetrics(response.data.saleReport);
      }
    };
    const getOrderChart = async () => {
      if (startDate > endDate) return;
      const response = await apiClient.get(`/sales/reports/order-chart?oaId=${oa?.id}&from=${startDate}&to=${endDate}`);
      if (response.code === RESPONSE_STATUS_OK) {
        setOrderChartData(response.data.saleReport);
      }
    };
    const getOrderItemsCategoryChart = async () => {
      if (startDate > endDate) return;
      const response = await apiClient.get(`/sales/reports/order-items-category-chart?oaId=${oa?.id}&from=${startDate}&to=${endDate}`);
      if (response.code === RESPONSE_STATUS_OK) {
        setOrderItemsCategoryData(response.data.saleReport);
      }
    };
    if (startDate > endDate) return;
    oa && getSaleMetrics();
    oa && getOrderChart();
    oa && getOrderItemsCategoryChart();
    
  }, [oa, startDate, endDate]);

  return (
    <>
      <OrgPageHeader title="Sale Dashboard" subTitle="Comprehensive overview of key metrics, activities, and data" />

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


      <SaleMetrics saleMetrics={saleMetrics} t={t} theme={theme} />

      <SaleOrderChart saleOrderChartData={orderChartData} t={t} theme={theme} />

      <SaleOrderSkuChart saleOrderChartData={orderChartData} t={t} theme={theme} />



      <Grid container spacing={1}>
        <Grid item xs={6}>
            <SaleOrderProductSubCategoryChart orderItemsCategoryData={orderItemsCategoryData} t={t} theme={theme} />
        </Grid>
        <Grid item xs={6}>
            <SaleOrderProductCategoryChart orderItemsCategoryData={orderItemsCategoryData} t={t} theme={theme} />
        </Grid>
      </Grid>

      <SaleOrderRevenueChart saleOrderChartData={orderChartData} t={t} theme={theme} />

      {/* <SaleCustomerChart followerChartData={followerChartData} t={t} theme={theme} />

      <SaleRevenueChart followerChartData={followerChartData} t={t} theme={theme} /> */}

    </>
  );
};

export default SaleDashboard;
