import { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function PriceChart() {
  const [chartData, setChartData] = useState(null);
  const [coin, setCoin] = useState("bitcoin");

  useEffect(() => {
    fetch(
      `https://api.coingecko.com/api/v3/coins/${coin}/market_chart?vs_currency=usd&days=7`
    )
      .then((res) => res.json())
      .then((data) => {
        const labels = data.prices.map((item) =>
          new Date(item[0]).toLocaleDateString()
        );

        const prices = data.prices.map((item) => item[1]);

        setChartData({
          labels,
          datasets: [
            {
              label: `${coin.toUpperCase()} Price (USD)`,
              data: prices,
              borderWidth: 2,
              tension: 0.3,
            },
          ],
        });
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, [coin]);

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
      },
      title: {
        display: true,
        text: `${coin.toUpperCase()} Price History (Last 7 Days)`,
      },
    },
  };

  if (!chartData) {
    return <h2>Loading chart...</h2>;
  }

  return (
    <div
      style={{
        width: "90%",
        maxWidth: "1000px",
        margin: "20px auto",
      }}
    >
      <div style={{ marginBottom: "20px" }}>
        <label htmlFor="coin-select">
          Select Cryptocurrency:
        </label>

        <select
          id="coin-select"
          value={coin}
          onChange={(e) => setCoin(e.target.value)}
          style={{
            marginLeft: "10px",
            padding: "8px",
          }}
        >
          <option value="bitcoin">Bitcoin</option>
          <option value="ethereum">Ethereum</option>
          <option value="solana">Solana</option>
        </select>
      </div>

      <Line data={chartData} options={options} />
    </div>
  );
}