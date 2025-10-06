import React, { useState } from "react";

const Reports = () => {
  const [selectedReport, setSelectedReport] = useState(null);

  const reports = [
    {
      id: 1,
      title: "Monthly User Report",
      description: "Comprehensive analysis of user activity for the past month",
      date: "October 2024",
      status: "Completed",
      color: "bg-green-100 text-green-800",
      icon: "📊"
    },
    {
      id: 2,
      title: "Revenue Analysis",
      description: "Quarterly revenue breakdown and financial insights",
      date: "Q3 2024",
      status: "Completed",
      color: "bg-blue-100 text-blue-800",
      icon: "💰"
    },
    {
      id: 3,
      title: "System Performance",
      description: "Server uptime and performance metrics report",
      date: "September 2024",
      status: "Completed",
      color: "bg-purple-100 text-purple-800",
      icon: "⚡"
    },
    {
      id: 4,
      title: "Customer Feedback",
      description: "Survey results and customer satisfaction ratings",
      date: "August 2024",
      status: "Completed",
      color: "bg-yellow-100 text-yellow-800",
      icon: "⭐"
    },
    {
      id: 5,
      title: "Security Audit",
      description: "Comprehensive security analysis and vulnerability assessment",
      date: "In Progress",
      status: "In Progress",
      color: "bg-orange-100 text-orange-800",
      icon: "🔒"
    },
    {
      id: 6,
      title: "Marketing Campaign",
      description: "ROI and engagement metrics for recent campaigns",
      date: "October 2024",
      status: "Completed",
      color: "bg-pink-100 text-pink-800",
      icon: "📈"
    }
  ];

  const stats = [
    { label: "Total Reports", value: "24", color: "bg-blue-500" },
    { label: "Completed", value: "18", color: "bg-green-500" },
    { label: "In Progress", value: "6", color: "bg-orange-500" }
  ];

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
              </div>
              <div className={`${stat.color} w-12 h-12 rounded-full flex items-center justify-center`}></div>
            </div>
          </div>
        ))}
      </div>

      {/* Reports Grid */}
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <h3 className="text-xl font-bold text-gray-800 mb-6">Recent Reports</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reports.map((report) => (
            <div
              key={report.id}
              className="border border-gray-200 rounded-lg p-5 hover:shadow-lg transition duration-200 cursor-pointer"
              onClick={() => setSelectedReport(report)}
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-4xl">{report.icon}</span>
                <span className={`${report.color} text-xs font-semibold px-3 py-1 rounded-full`}>
                  {report.status}
                </span>
              </div>
              <h4 className="text-lg font-bold text-gray-800 mb-2">{report.title}</h4>
              <p className="text-gray-600 text-sm mb-3">{report.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">{report.date}</span>
                <button className="text-blue-600 text-sm font-medium hover:text-blue-800">
                  View →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Selected Report Modal */}
      {selectedReport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={() => setSelectedReport(null)}>
          <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full m-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold text-gray-800">{selectedReport.title}</h3>
              <button onClick={() => setSelectedReport(null)} className="text-gray-500 hover:text-gray-800 text-2xl">
                ×
              </button>
            </div>
            <p className="text-gray-600 mb-4">{selectedReport.description}</p>
            <div className="space-y-2 mb-6">
              <p className="text-sm text-gray-600">
                <span className="font-semibold">Date:</span> {selectedReport.date}
              </p>
              <p className="text-sm text-gray-600">
                <span className="font-semibold">Status:</span> {selectedReport.status}
              </p>
            </div>
            <div className="flex gap-3">
              <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 transition duration-200">
                Download PDF
              </button>
              <button className="flex-1 bg-gray-200 text-gray-700 py-2 px-4 rounded-lg font-semibold hover:bg-gray-300 transition duration-200">
                Share
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;