import React, { useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const OverviewContent = () => {
  const [chartFilter, setChartFilter] = useState("monthly");

  const stats = [
    { title: "Issues List", count: 24, color: "bg-red-500" },
    { title: "Alerts", count: 12, color: "bg-yellow-500" },
    { title: "New Users", count: 38, color: "bg-green-500" }
  ];

  const dailyData = [
    { name: "Mon", users: 120 },
    { name: "Tue", users: 150 },
    { name: "Wed", users: 180 },
    { name: "Thu", users: 140 },
    { name: "Fri", users: 200 },
    { name: "Sat", users: 170 },
    { name: "Sun", users: 160 }
  ];

  const monthlyData = [
    { name: "Jan", users: 1200 },
    { name: "Feb", users: 1500 },
    { name: "Mar", users: 1800 },
    { name: "Apr", users: 1600 },
    { name: "May", users: 2000 },
    { name: "Jun", users: 2200 },
    { name: "Jul", users: 2400 },
    { name: "Aug", users: 2100 },
    { name: "Sep", users: 2300 },
    { name: "Oct", users: 2500 },
    { name: "Nov", users: 2600 },
    { name: "Dec", users: 2800 }
  ];

  const yearlyData = [
    { name: "2019", users: 15000 },
    { name: "2020", users: 18000 },
    { name: "2021", users: 22000 },
    { name: "2022", users: 26000 },
    { name: "2023", users: 30000 },
    { name: "2024", users: 35000 }
  ];

  const getChartData = () => {
    if (chartFilter === "daily") return dailyData;
    if (chartFilter === "monthly") return monthlyData;
    if (chartFilter === "yearly") return yearlyData;
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-6 border border-gray-200 hover:shadow-lg transition duration-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium mb-2">{stat.title}</p>
                <p className="text-4xl font-bold text-gray-800">{stat.count}</p>
              </div>
              <div className={`${stat.color} w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold`}>
                {stat.count}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Single Chart with Filter */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-800">User Statistics</h3>
          <div className="flex gap-2">
            <button
              onClick={() => setChartFilter("daily")}
              className={`px-4 py-2 rounded-lg font-medium transition duration-200 ${
                chartFilter === "daily"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Daily
            </button>
            <button
              onClick={() => setChartFilter("monthly")}
              className={`px-4 py-2 rounded-lg font-medium transition duration-200 ${
                chartFilter === "monthly"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setChartFilter("yearly")}
              className={`px-4 py-2 rounded-lg font-medium transition duration-200 ${
                chartFilter === "yearly"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              Yearly
            </button>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={getChartData()}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="name" stroke="#6b7280" />
            <YAxis stroke="#6b7280" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#bae6fd', 
                border: 'none', 
                borderRadius: '8px',
                color: '#ffffff'
              }}
              labelStyle={{ color: '#ffffff', fontWeight: 'bold' }}
              itemStyle={{ color: '#ffffff' }}
            />
            <Legend />
            <defs>
              <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.05}/>
              </linearGradient>
            </defs>
            <Line 
              type="monotone" 
              dataKey="users" 
              stroke="#1e40af" 
              strokeWidth={3}
              dot={{ fill: '#1e40af', strokeWidth: 2, r: 5 }}
              activeDot={{ r: 7 }}
              fill="url(#colorUsers)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default OverviewContent;