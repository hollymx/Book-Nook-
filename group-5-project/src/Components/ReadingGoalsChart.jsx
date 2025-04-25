
import './ReadingGoalsChart.css';
import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

function ReadingGoalsChart({ goal = 30, read = 12 }) {
  const remaining = (goal - read);

  const data = {
    labels: ['Books Read', 'Books To Read'],
    datasets: [
      {
        data: [read, remaining],
        backgroundColor: ['#ffb6b9', '#fcd5ce'],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    cutout: '65%',
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#4A5568',
        },
      },
    },
  };

  return (
    <div className="reading-chart-container">
      <h3>Your Reading Goal!</h3>
      <Doughnut data={data} options={options} />
      <p>{`You've read ${read} of ${goal} books`}</p>
    </div>
  );
}

export default ReadingGoalsChart;









