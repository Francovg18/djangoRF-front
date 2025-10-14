import { useState } from "react";
import { Activity, BarChart3, Building2, TrendingUp } from "lucide-react";
import DashboardGeneral from "../components/dashboard/DashboardGeneral";
import DashboardDepartamentos from "../components/dashboard/DashboardDepartamentos";
import DashboardAnalisis from "../components/dashboard/DashboardAnalisis";
import React from "react";

const Dashboard = () => {
  const [selectedTab, setSelectedTab] = useState('general');

  const tabs = [
    { id: 'general', label: 'General', icon: BarChart3 },
    { id: 'departamentos', label: 'Departamentos', icon: Building2 },
    { id: 'analisis', label: 'Análisis Avanzado', icon: TrendingUp }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-blue-600 rounded-lg shadow-lg">
              <Activity className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-gray-800">
              Dashboard de Recursos
            </h1>
          </div>
          <p className="text-gray-600 text-lg ml-14">
            Monitoreo en tiempo real de consumos y pagos
          </p>
        </div>

        <div className="mb-8 flex gap-3 overflow-x-auto pb-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
                  selectedTab === tab.id
                    ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-50 hover:shadow-md border border-gray-200'
                }`}
              >
                <Icon className="w-5 h-5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="animate-fade-in">
          {selectedTab === 'general' && <DashboardGeneral />}
          {selectedTab === 'departamentos' && <DashboardDepartamentos />}
          {selectedTab === 'analisis' && <DashboardAnalisis />}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;