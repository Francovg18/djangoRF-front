import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import React from "react";
import {
  fetchConsumoPorServicio,
  fetchMorosidadPorEstado,
  fetchTopDepartamentos,
  fetchPagosTiempo,
  fetchAlertasPorRiesgo,
  fetchMapaCalorConsumo,
  fetchConsumoPorHabitante,
  fetchDepartamentosInfo,
  fetchRankingRiesgo
} from "../redux/dashboardSlice";

import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend,
  LineChart, Line, CartesianGrid,
  ScatterChart, Scatter
} from "recharts";

import { 
  Droplets, 
  Zap, 
  Flame, 
  AlertTriangle, 
  TrendingUp, 
  DollarSign,
  Building2,
  Activity,
  AlertCircle,
  Home,
  Users,
  Gauge,
  MapPin,
  Award
} from "lucide-react";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"];
const RISK_COLORS = {
  Bajo: "#10b981",
  Medio: "#f59e0b",
  Alto: "#ef4444"
};

const Dashboard = () => {
  const dispatch = useDispatch();
  const {
    consumo,
    morosidad,
    topDepartamentos,
    pagos,
    alertas,
    mapaCalor,
    consumoPorHabitante,
    departamentos,
    rankingRiesgo,
    loading,
    error,
  } = useSelector((state) => state.dashboard);

  const [selectedTab, setSelectedTab] = useState('general');

  useEffect(() => {
    dispatch(fetchConsumoPorServicio());
    dispatch(fetchMorosidadPorEstado());
    dispatch(fetchTopDepartamentos());
    dispatch(fetchPagosTiempo());
    dispatch(fetchAlertasPorRiesgo());
    dispatch(fetchMapaCalorConsumo());
    dispatch(fetchConsumoPorHabitante());
    dispatch(fetchDepartamentosInfo());
    dispatch(fetchRankingRiesgo());
  }, [dispatch]);

  const safeMorosidad = Array.isArray(morosidad) ? morosidad : [];
  const safeAlertas = Array.isArray(alertas) ? alertas : [];
  const safeTopDepartamentos = Array.isArray(topDepartamentos) ? topDepartamentos : [];
  const safePagos = Array.isArray(pagos) ? pagos : [];
  const safeMapaCalor = Array.isArray(mapaCalor) ? mapaCalor : [];
  const safeConsumoPorHabitante = Array.isArray(consumoPorHabitante) ? consumoPorHabitante : [];
  const safeDepartamentos = Array.isArray(departamentos) ? departamentos : [];
  const safeRankingRiesgo = Array.isArray(rankingRiesgo) ? rankingRiesgo : [];

  // Calcular totales
  const totalAlertas = safeAlertas.reduce((sum, item) => sum + item.total, 0);
  const alertasAltas = safeAlertas.find(a => a.nivel_riesgo === "Alto")?.total || 0;
  const totalDepartamentos = safeDepartamentos.length;
  const departamentosOcupados = safeDepartamentos.filter(d => d.ocupado).length;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-xl text-blue-600 font-semibold">Cargando dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-red-50 to-red-100">
        <div className="bg-white p-8 rounded-2xl shadow-xl border-l-4 border-red-500">
          <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-xl text-red-600 font-semibold">Error: {error}</p>
        </div>
      </div>
    );
  }

  const StatCard = ({ icon: Icon, title, value, unit, color, delay, bgColor }) => (
    <div 
      className={`bg-white rounded-2xl shadow-lg p-6 transform transition-all duration-500 hover:scale-105 hover:shadow-2xl animate-fade-in border-l-4`}
      style={{ 
        animationDelay: `${delay}ms`,
        borderColor: color
      }}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium mb-2">{title}</p>
          <p className="text-3xl font-bold text-gray-800">
            {value?.toLocaleString() || 0}
            <span className="text-lg text-gray-500 ml-2">{unit}</span>
          </p>
        </div>
        <div className={`${bgColor} p-4 rounded-xl`}>
          <Icon className="w-8 h-8 text-white" />
        </div>
      </div>
      <div className="mt-4 h-1 bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full bg-gradient-to-r ${bgColor}`} style={{ width: '75%' }}></div>
      </div>
    </div>
  );

  const KPICard = ({ icon: Icon, title, value, color, delay }) => (
    <div 
      className="bg-white rounded-xl shadow-md p-4 transform transition-all duration-500 hover:shadow-lg animate-fade-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-3">
        <div className={`${color} p-3 rounded-lg`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div>
          <p className="text-gray-600 text-sm">{title}</p>
          <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
      </div>
    </div>
  );

  const ChartCard = ({ title, icon: Icon, children, delay }) => (
    <div 
      className="bg-white rounded-2xl shadow-lg p-6 transform transition-all duration-500 hover:shadow-2xl animate-slide-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-3 rounded-xl">
          <Icon className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-xl font-bold text-gray-800">{title}</h2>
      </div>
      {children}
    </div>
  );

  const AlertaTag = ({ nivel, total }) => {
    const colorMap = {
      "Alto": "bg-red-100 text-red-800 border-red-300",
      "Medio": "bg-yellow-100 text-yellow-800 border-yellow-300",
      "Bajo": "bg-green-100 text-green-800 border-green-300"
    };
    
    return (
      <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 font-semibold ${colorMap[nivel] || 'bg-gray-100'}`}>
        <AlertCircle className="w-4 h-4" />
        {nivel}: {total}
      </span>
    );
  };

  const DepartamentoCard = ({ dept, index }) => {
    const ocupadoColor = dept.ocupado ? 'bg-green-100 border-green-300' : 'bg-gray-100 border-gray-300';
    const ocupadoText = dept.ocupado ? 'text-green-700' : 'text-gray-500';
    
    return (
      <div 
        className={`${ocupadoColor} rounded-xl p-4 border-2 transition-all hover:shadow-md`}
        style={{ animationDelay: `${index * 50}ms` }}
      >
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <Building2 className="w-5 h-5" />
            Depto {dept.numero}
          </h3>
          <span className={`${ocupadoText} text-sm font-semibold`}>
            {dept.ocupado ? '✓ Ocupado' : '○ Libre'}
          </span>
        </div>
        {dept.ocupado && (
          <div className="space-y-1 text-sm">
            <p className="text-gray-700 flex items-center gap-2">
              <Users className="w-4 h-4" />
              {dept.habitantes || 0} habitantes
            </p>
            <p className="text-gray-700">
              Inquilino: {dept.inquilino || 'N/A'}
            </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
          opacity: 0;
        }
        .animate-slide-up {
          animation: slide-up 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center gap-3">
            <Activity className="w-10 h-10 text-blue-600" />
            Dashboard de Recursos
          </h1>
          <p className="text-gray-600">📊 Monitoreo en tiempo real de consumos y pagos</p>
        </div>

        {/* Tabs */}
        <div className="mb-8 flex gap-2 overflow-x-auto animate-fade-in">
          {['general', 'departamentos', 'analisis'].map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                selectedTab === tab
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-50'
              }`}
            >
              {tab === 'general' && '📊 General'}
              {tab === 'departamentos' && '🏢 Departamentos'}
              {tab === 'analisis' && '📈 Análisis Avanzado'}
            </button>
          ))}
        </div>

        {/* General Tab */}
        {selectedTab === 'general' && (
          <>
            {/* KPI Section */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <KPICard 
                icon={Home}
                title="Total Departamentos"
                value={totalDepartamentos}
                color="bg-blue-500"
                delay={0}
              />
              <KPICard 
                icon={Users}
                title="Departamentos Ocupados"
                value={departamentosOcupados}
                color="bg-green-500"
                delay={100}
              />
              <KPICard 
                icon={AlertTriangle}
                title="Alertas Activas"
                value={totalAlertas}
                color="bg-amber-500"
                delay={200}
              />
              <KPICard 
                icon={AlertCircle}
                title="Alertas Críticas"
                value={alertasAltas}
                color="bg-red-500"
                delay={300}
              />
            </div>

            {/* Consumption Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <StatCard 
                icon={Droplets}
                title="Consumo de Agua"
                value={consumo?.total_agua}
                unit="m³"
                color="#3b82f6"
                bgColor="bg-blue-500"
                delay={0}
              />
              <StatCard 
                icon={Zap}
                title="Consumo de Luz"
                value={consumo?.total_luz}
                unit="kWh"
                color="#f59e0b"
                bgColor="bg-yellow-500"
                delay={100}
              />
              <StatCard 
                icon={Flame}
                title="Consumo de Gas"
                value={consumo?.total_gas}
                unit="m³"
                color="#ef4444"
                bgColor="bg-orange-500"
                delay={200}
              />
            </div>

            {/* Alerts Section */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 animate-slide-up" style={{ animationDelay: "250ms" }}>
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-red-500" />
                Estado de Alertas por Nivel de Riesgo
              </h2>
              <div className="flex flex-wrap gap-3">
                {safeAlertas.map((alerta, idx) => (
                  <AlertaTag 
                    key={idx}
                    nivel={alerta.nivel_riesgo}
                    total={alerta.total}
                  />
                ))}
              </div>
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <ChartCard title="Morosidad por Estado" icon={AlertTriangle} delay={300}>
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={safeMorosidad}
                      dataKey="total"
                      nameKey="estado"
                      cx="50%"
                      cy="50%"
                      outerRadius={90}
                      label={({ estado, total }) => `${estado}: ${total}`}
                      labelLine={false}
                    >
                      {safeMorosidad.map((_, index) => (
                        <Cell key={index} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                        borderRadius: '12px',
                        border: 'none',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                      }}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="Alertas por Nivel de Riesgo" icon={AlertCircle} delay={350}>
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={safeAlertas}
                      dataKey="total"
                      nameKey="nivel_riesgo"
                      cx="50%"
                      cy="50%"
                      outerRadius={90}
                      label={({ nivel_riesgo, total }) => `${nivel_riesgo}: ${total}`}
                      labelLine={false}
                    >
                      {safeAlertas.map((entry) => (
                        <Cell key={entry.nivel_riesgo} fill={RISK_COLORS[entry.nivel_riesgo] || COLORS[0]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                        borderRadius: '12px',
                        border: 'none',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                      }}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>

            {/* Charts Row 2 */}
            <div className="grid grid-cols-1 gap-6 mb-8">
              <ChartCard title="Top 5 Departamentos por Consumo" icon={Building2} delay={400}>
                <ResponsiveContainer width="100%" height={320}>
                  <BarChart data={safeTopDepartamentos}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis 
                      dataKey="departamento__numero" 
                      tick={{ fill: '#6b7280' }}
                      axisLine={{ stroke: '#e5e7eb' }}
                    />
                    <YAxis 
                      tick={{ fill: '#6b7280' }}
                      axisLine={{ stroke: '#e5e7eb' }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                        borderRadius: '12px',
                        border: 'none',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                      }}
                      cursor={{ fill: 'rgba(59, 130, 246, 0.1)' }}
                    />
                    <Bar 
                      dataKey="total_consumo" 
                      fill="url(#colorGradient)" 
                      radius={[8, 8, 0, 0]}
                    />
                    <defs>
                      <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3b82f6" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                      </linearGradient>
                    </defs>
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="Pagos por Mes (Tendencia)" icon={DollarSign} delay={450}>
                <ResponsiveContainer width="100%" height={320}>
                  <LineChart data={safePagos}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis 
                      dataKey="mes" 
                      tick={{ fill: '#6b7280' }}
                      axisLine={{ stroke: '#e5e7eb' }}
                    />
                    <YAxis 
                      tick={{ fill: '#6b7280' }}
                      axisLine={{ stroke: '#e5e7eb' }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                        borderRadius: '12px',
                        border: 'none',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="total" 
                      stroke="#10b981" 
                      strokeWidth={3}
                      dot={{ fill: '#10b981', r: 6 }}
                      activeDot={{ r: 8 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>
          </>
        )}

        {/* Departamentos Tab */}
        {selectedTab === 'departamentos' && (
          <>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Estado de Departamentos</h2>
              <p className="text-gray-600">Información en tiempo real de todos los departamentos</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {safeDepartamentos.map((dept, index) => (
                <DepartamentoCard key={dept.id} dept={dept} index={index} />
              ))}
            </div>

            {safeDepartamentos.length === 0 && (
              <div className="text-center py-12 bg-white rounded-2xl shadow-lg">
                <Building2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 text-lg">No hay departamentos registrados</p>
              </div>
            )}
          </>
        )}

        {/* Análisis Avanzado Tab */}
        {selectedTab === 'analisis' && (
          <>
            <div className="grid grid-cols-1 gap-6 mb-8">
              {/* Mapa de Calor */}
              <ChartCard title="Mapa de Calor - Consumo por Departamento y Tipo" icon={MapPin} delay={0}>
                <ResponsiveContainer width="100%" height={400}>
                  <ScatterChart>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis 
                      dataKey="departamento__numero" 
                      name="Departamento"
                      tick={{ fill: '#6b7280' }}
                      axisLine={{ stroke: '#e5e7eb' }}
                    />
                    <YAxis 
                      dataKey="consumo_total" 
                      name="Consumo"
                      tick={{ fill: '#6b7280' }}
                      axisLine={{ stroke: '#e5e7eb' }}
                    />
                    <Tooltip 
                      cursor={{ strokeDasharray: '3 3' }}
                      contentStyle={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                        borderRadius: '12px',
                        border: 'none',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                      }}
                    />
                    <Legend />
                    <Scatter 
                      name="Consumo" 
                      data={safeMapaCalor} 
                      fill="#3b82f6"
                    />
                  </ScatterChart>
                </ResponsiveContainer>
              </ChartCard>

              {/* Consumo por Habitante */}
              <ChartCard title="Consumo Promedio por Habitante" icon={Users} delay={100}>
                <ResponsiveContainer width="100%" height={320}>
                  <BarChart data={safeConsumoPorHabitante}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis 
                      dataKey="departamento__numero" 
                      tick={{ fill: '#6b7280' }}
                      axisLine={{ stroke: '#e5e7eb' }}
                    />
                    <YAxis 
                      tick={{ fill: '#6b7280' }}
                      axisLine={{ stroke: '#e5e7eb' }}
                    />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                        borderRadius: '12px',
                        border: 'none',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                      }}
                    />
                    <Legend />
                    <Bar dataKey="consumo_por_habitante" fill="#10b981" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>

              {/* Ranking de Riesgo */}
              <ChartCard title="Ranking de Departamentos por Riesgo" icon={Award} delay={200}>
                <div className="space-y-3">
                  {safeRankingRiesgo.slice(0, 10).map((item, index) => {
                    const riskLevel = item.nivel_riesgo || 'Bajo';
                    const riskColor = RISK_COLORS[riskLevel] || RISK_COLORS.Bajo;
                    
                    return (
                      <div 
                        key={index}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-center gap-4">
                          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold">
                            {index + 1}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-800">
                              Departamento {item.departamento__numero}
                            </p>
                            <p className="text-sm text-gray-600">
                              Score: {item.score_riesgo?.toFixed(2) || 'N/A'}
                            </p>
                          </div>
                        </div>
                        <span 
                          className="px-4 py-2 rounded-full font-semibold text-sm"
                          style={{ 
                            backgroundColor: `${riskColor}20`,
                            color: riskColor
                          }}
                        >
                          {riskLevel}
                        </span>
                      </div>
                    );
                  })}
                </div>
                {safeRankingRiesgo.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    No hay datos de riesgo disponibles
                  </div>
                )}
              </ChartCard>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;