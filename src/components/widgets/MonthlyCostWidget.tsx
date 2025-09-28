import {
  Card,
  CardContent,
  CardHeader,
  Stack,
  Typography,
} from "@mui/material";
import api from "api";
import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import { useToastStore } from "store/toastStore";
import { MonthlyCostDataType } from "types/charts";

export default function MonthlyCostWidget() {
  const { success, error } = useToastStore();

  const currentDate = new Date();
  const [fromYear, setFromYear] = useState<number>(
    currentDate.getFullYear() - 1
  );
  const [fromMonth, setFromMonth] = useState<number>(
    currentDate.getMonth() + 1
  );

  const [toYear, setToYear] = useState<number>(currentDate.getFullYear());
  const [toMonth, setToMonth] = useState<number>(currentDate.getMonth() + 1);

  const [chartData, setChartData] = useState<MonthlyCostDataType[]>();
  useEffect(() => {
    console.log("getMonthlyCost", { fromMonth, fromYear, toMonth, toYear });
    api.charts
      .getMonthlyCost(fromMonth, fromYear, toMonth, toYear)
      .then((res) => {
        setChartData(res);
      });
  }, [fromYear, fromMonth, toYear, toMonth]);

  return (
    <Card
      sx={{
        padding: 2,
        width: 600,
        height: 300,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <CardHeader
        title={<Typography>Costi mensili</Typography>}
        subheader={
          <Typography>
            Da {fromMonth}-{fromYear} a {toMonth}-{toYear}
          </Typography>
        }
      />
      <CardContent>
        <Stack
          style={{
            flexGrow: 1,
            height: 180,
            width: "100%",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <Line
            options={{
              responsive: true,
              plugins: {
                legend: {
                  display: true,
                  position: "chartArea",
                  align: "start",
                },
                title: { display: false },
              },
              scales: {
                x: { title: { display: true, text: "Mesi" } },
                y: {
                  title: { display: true, text: "Costi" },
                  ticks: {
                    callback: function (value) {
                      return `$${value}`;
                    },
                  },
                },
                y1: {
                  title: { display: true, text: "Esportazioni" },
                  type: "linear" as const,
                  display: true,
                  position: "right" as const,
                  grid: {
                    drawOnChartArea: false,
                  },
                },
              },
            }}
            data={{
              labels:
                chartData?.map((item) => `${item.month}-${item.year}`) ?? [],
              datasets: [
                {
                  label: "Costi mensili",
                  data: chartData?.map((item) => item.value) ?? [],
                  borderColor: "rgba(75,192,192,1)",
                  backgroundColor: "rgba(75,192,192,0.2)",
                  fill: true,
                  tension: 0.4,
                  yAxisID: "y",
                },
                {
                  label: "Numero esportazioni",
                  data: chartData?.map((item) => item.count ?? 0) ?? [],
                  borderColor: "rgba(206, 89, 5, 1)",
                  backgroundColor: "rgba(180, 87, 16, 0.2)",
                  fill: true,
                  tension: 0.4,
                  yAxisID: "y1",
                },
              ],
            }}
          />
        </Stack>
      </CardContent>
    </Card>
  );
}
