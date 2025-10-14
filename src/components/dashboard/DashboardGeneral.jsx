import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchConsumoPorServicio,
  fetchMorosidadPorEstado,
  fetchTopDepartamentos,
  fetchPagosTiempo,
  fetchAlertasPorRiesgo,
} from "../../redux/dashboardSlice";
import React from "react";
import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend,
  LineChart, Line, CartesianGrid,
} from "recharts";

import { 
  Droplets, 
  Zap, 
  Flame, 
  AlertTriangle, 
  DollarSign,
  Building2,
  AlertCircle,
  Home,
  TrendingUp,
  Activity,
} from "lucide-react";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"];
const RISK_COLORS = {
  Bajo: "#10b981",
  Medio: "#f59e0b",
  Alto: "#ef4444"
};

const DashboardGeneral = () => {
  const dispatch = useDispatch();
  const {
    consumo,
    morosidad,
    topDepartamentos,
    pagos,
    alertas,
    loading,
    error,
  } = useSelector((state) => state.dashboard);

  console.log('DashboardGeneral - Data:', { consumo, morosidad, topDepartamentos, pagos, alertas });

  useEffect(() => {
    dispatch(fetchConsumoPorServicio());
    dispatch(fetchMorosidadPorEstado());
    dispatch(fetchTopDepartamentos());
    dispatch(fetchPagosTiempo());
    dispatch(fetchAlertasPorRiesgo());
  }, [dispatch]);

  const safeMorosidad = Array.isArray(morosidad) ? morosidad : [];
  const safeAlertas = Array.isArray(alertas) ? alertas : [];
  const safeTopDepartamentos = Array.isArray(topDepartamentos) ? topDepartamentos : [];
  const safePagos = Array.isArray(pagos) ? pagos : [];

  const totalAlertas = safeAlertas.reduce((sum, item) => sum + item.total, 0);
  const alertasAltas = safeAlertas.find(a => a.nivel_riesgo === "Alto")?.total || 0;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-gray-200 border-t-blue-600 mb-4"></div>
          <p className="text-gray-600 font-medium">Cargando datos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-sm border border-red-100 p-8 max-w-md w-full">
          <div className="flex justify-center mb-4">
            <div className="bg-red-50 rounded-full p-3">
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 text-center mb-2">Error al cargar datos</h3>
          <p className="text-gray-600 text-center">{error}</p>
        </div>
      </div>
    );
  }

  const StatCard = ({ icon: Icon, title, value, unit, color, iconBg }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className={`${iconBg} rounded-lg p-3`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="flex items-center gap-1 text-green-600 text-sm font-medium">
          <TrendingUp className="w-4 h-4" />
          <span>+12%</span>
        </div>
      </div>
      <div>
        <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
        <p className="text-3xl font-bold text-gray-900">
          {value?.toLocaleString() || 0}
          {unit && <span className="text-lg text-gray-400 ml-1 font-normal">{unit}</span>}
        </p>
      </div>
    </div>
  );

  const KPICard = ({ icon: Icon, title, value, iconBg, accent }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 hover:shadow-md transition-all duration-300 group">
      <div className="flex items-center gap-4">
        <div className={`${iconBg} rounded-lg p-3 group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <p className="text-gray-500 text-sm mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
      </div>
      <div className="mt-4 h-1 bg-gray-100 rounded-full overflow-hidden">
        <div className={`h-full ${accent} transition-all duration-500`} style={{ width: '70%' }}></div>
      </div>
    </div>
  );

  const ChartCard = ({ title, icon: Icon, children, iconBg }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center gap-3 mb-6 pb-4 border-b border-gray-100">
        <div className={`${iconBg} rounded-lg p-2.5`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      </div>
      {children}
    </div>
  );

  const AlertaTag = ({ nivel, total }) => {
    const styles = {
      "Alto": {
        bg: "bg-red-50",
        text: "text-red-700",
        border: "border-red-200",
        icon: "text-red-500"
      },
      "Medio": {
        bg: "bg-amber-50",
        text: "text-amber-700",
        border: "border-amber-200",
        icon: "text-amber-500"
      },
      "Bajo": {
        bg: "bg-green-50",
        text: "text-green-700",
        border: "border-green-200",
        icon: "text-green-500"
      }
    };
    
    const style = styles[nivel] || styles["Bajo"];
    
    return (
      <div className={`${style.bg} ${style.border} border rounded-lg px-4 py-3 flex items-center gap-3`}>
        <AlertCircle className={`w-5 h-5 ${style.icon}`} />
        <div>
          <p className={`text-xs font-medium ${style.text} uppercase tracking-wide`}>{nivel}</p>
          <p className="text-2xl font-bold text-gray-900">{total}</p>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-blue-600 rounded-lg p-2">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard General</h1>
          </div>
          <p className="text-gray-500 ml-14">Resumen de métricas y consumos del edificio</p>
        </div>

        {/* KPI Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <KPICard 
            icon={Home}
            title="Total Alertas"
            value={totalAlertas}
            iconBg="bg-blue-600"
            accent="bg-blue-600"
          />
          <KPICard 
            icon={AlertCircle}
            title="Alertas Críticas"
            value={alertasAltas}
            iconBg="bg-red-600"
            accent="bg-red-600"
          />
          <KPICard 
            icon={Droplets}
            title="Consumo Agua"
            value={`${consumo?.total_agua || 0} m³`}
            iconBg="bg-cyan-600"
            accent="bg-cyan-600"
          />
          <KPICard 
            icon={Zap}
            title="Consumo Luz"
            value={`${consumo?.total_luz || 0} kWh`}
            iconBg="bg-yellow-600"
            accent="bg-yellow-600"
          />
        </div>

        {/* Consumption Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <StatCard 
            icon={Droplets}
            title="Consumo de Agua"
            value={consumo?.total_agua}
            unit="m³"
            iconBg="bg-cyan-600"
          />
          <StatCard 
            icon={Zap}
            title="Consumo de Luz"
            value={consumo?.total_luz}
            unit="kWh"
            iconBg="bg-yellow-600"
          />
          <StatCard 
            icon={Flame}
            title="Consumo de Gas"
            value={consumo?.total_gas}
            unit="m³"
            iconBg="bg-orange-600"
          />
        </div>

        {/* Alerts Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-red-600 rounded-lg p-2.5">
              <AlertTriangle className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">Estado de Alertas por Nivel de Riesgo</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartCard title="Morosidad por Estado" icon={AlertTriangle} iconBg="bg-orange-600">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={safeMorosidad}
                  dataKey="total"
                  nameKey="estado"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={({ estado, total }) => `${estado}: ${total}`}
                  labelLine={false}
                >
                  {safeMorosidad.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#ffffff', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Alertas por Nivel de Riesgo" icon={AlertCircle} iconBg="bg-red-600">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={safeAlertas}
                  dataKey="total"
                  nameKey="nivel_riesgo"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label={({ nivel_riesgo, total }) => `${nivel_riesgo}: ${total}`}
                  labelLine={false}
                >
                  {safeAlertas.map((entry) => (
                    <Cell key={entry.nivel_riesgo} fill={RISK_COLORS[entry.nivel_riesgo] || COLORS[0]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#ffffff', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 gap-6">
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

          <ChartCard title="Pagos por Mes (Tendencia)" icon={DollarSign} iconBg="bg-green-600">
            <ResponsiveContainer width="100%" height={340}>
              <LineChart data={safePagos}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" vertical={false} />
                <XAxis 
                  dataKey="mes" 
                  tick={{ fill: '#6b7280', fontSize: 12 }}
                  axisLine={{ stroke: '#e5e7eb' }}
                  tickLine={{ stroke: '#e5e7eb' }}
                />
                <YAxis 
                  tick={{ fill: '#6b7280', fontSize: 12 }}
                  axisLine={{ stroke: '#e5e7eb' }}
                  tickLine={{ stroke: '#e5e7eb' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#ffffff', 
                    borderRadius: '8px',
                    border: '1px solid #e5e7eb',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="total" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  dot={{ fill: '#10b981', r: 5, strokeWidth: 2, stroke: '#ffffff' }}
                  activeDot={{ r: 7, strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>
      </div>
    </div>
  );
};

export default DashboardGeneral;