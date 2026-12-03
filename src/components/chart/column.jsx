// material-ui
import * as Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";
import { useRef } from "react";
// third-party

// chart options
// ==============================|| SALES COLUMN CHART ||============================== //

export const defaultOptions = {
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
      text: "Số tin gửi"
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
      name: "Không tính phí",
      data: [0, 0, 0, 0, 0, 3, 1]
    },
    {
      name: "Tính phí",
      data: [1, 0, 6, 1, 0, 0, 3]
    }
  ]
};

const ColumnChart = (props) => {
  const chartComponentRef = useRef(null);

  return <HighchartsReact highcharts={Highcharts} options={defaultOptions} ref={chartComponentRef} {...props} />;
};
export default ColumnChart;
