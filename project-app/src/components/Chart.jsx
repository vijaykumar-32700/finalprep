import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import "../styles/components.css";

const Chart = ({ data }) => {
  return (
    <div className="chart-container">
      <h3>Participation Overview</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="participants" fill="#004aad" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Chart;