import React from 'react';
import { Line, LineChart, XAxis, YAxis, Legend } from 'recharts';

const resultData = [
    {
      "id": 1,
      "name": "Ethan Carter",
      "physics": 78,
      "chemistry": 82,
      "math": 91
    },
    {
      "id": 2,
      "name": "Olivia Bennett",
      "physics": 85,
      "chemistry": 79,
      "math": 88
    },
    {
      "id": 3,
      "name": "Liam Anderson",
      "physics": 92,
      "chemistry": 94,
      "math": 96
    },
    {
      "id": 4,
      "name": "Sophia Mitchell",
      "physics": 67,
      "chemistry": 73,
      "math": 70
    },
    {
      "id": 5,
      "name": "Noah Richardson",
      "physics": 74,
      "chemistry": 68,
      "math": 77
    },
    {
      "id": 6,
      "name": "Ava Thompson",
      "physics": 88,
      "chemistry": 90,
      "math": 85
    },
    {
      "id": 7,
      "name": "Mason Walker",
      "physics": 59,
      "chemistry": 64,
      "math": 61
    },
    {
      "id": 8,
      "name": "Isabella Hayes",
      "physics": 81,
      "chemistry": 79,
      "math": 84
    },
    {
      "id": 9,
      "name": "Lucas Parker",
      "physics": 95,
      "chemistry": 92,
      "math": 98
    },
    {
      "id": 10,
      "name": "Charlotte Reed",
      "physics": 69,
      "chemistry": 72,
      "math": 71
    }
  ]

const ResultChart = () => {
    return (
        <div>
            <LineChart width={800} height={300} data={resultData}>
                <XAxis dataKey="name"></XAxis>
                <YAxis></YAxis>
                <Legend verticalAlign='top' height={36}></Legend>
                <Line dataKey={'physics'} stroke='blue'></Line>
                <Line dataKey={'chemistry'} stroke='purple'></Line>
                <Line dataKey={'math'} stroke='red'></Line>
            </LineChart>
        </div>
    );
};

export default ResultChart;