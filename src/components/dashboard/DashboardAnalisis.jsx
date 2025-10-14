import { useState, useEffect } from "react";
import React from "react";
import DashboardInfo from "./DashboardInfo";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend,
  CartesianGrid, ScatterChart, Scatter, LineChart, Line, Area, AreaChart,
  PieChart, Pie, Cell
} from "recharts";

import { MapPin, Users, Award, AlertTriangle, TrendingUp, Activity, Zap, Droplet, Home } from "lucide-react";

const RISK_COLORS = {
  Bajo: "#10b981",
  Medio: "#f59e0b",
  Alto: "#ef4444"
};

// Función para generar datos random
const generarDatosRandom = () => {
  const departamentos = [];
  const numDepartamentos = 15;

  for (let i = 1; i <= numDepartamentos; i++) {
    const deptoNum = `${Math.floor(i / 3) + 1}0${i}`;
    departamentos.push({
      numero: deptoNum,
      consumo_total: Math.floor(Math.random() * 4000) + 2000,
      consumo_por_habitante: Math.floor(Math.random() * 150) + 100,
      habitantes: Math.floor(Math.random() * 15) + 5,
      tipo: i % 3 === 0 ? "Comercial" : "Residencial",
      score_riesgo: parseFloat((Math.random() * 8 + 2).toFixed(1)),
    });
  }

  // Calcular nivel de riesgo
  departamentos.forEach(d => {
    if (d.score_riesgo >= 7.5) d.nivel_riesgo = "Alto";
    else if (d.score_riesgo >= 5) d.nivel_riesgo = "Medio";
    else d.nivel_riesgo = "Bajo";
  });

  return departamentos;
};

const DashboardAnalisis = () => {
  const [datos, setDatos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    // Simular carga de datos
    setTimeout(() => {
      setDatos(generarDatosRandom());
      setLoading(false);
    }, 1500);
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center p-12 min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="relative">
          <div className="animate-spin rounded-full h-20 w-20 border-b-4 border-t-4 border-blue-600"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <Zap className="w-8 h-8 text-blue-600 animate-pulse" />
          </div>
        </div>
        <p className="mt-6 text-xl font-semibold text-gray-700 animate-pulse">Cargando análisis...</p>
      </div>
    );
  }

  const ChartCard = ({ title, icon: Icon, children, delay, gradient, index }) => (
    <div 
      className="bg-white rounded-3xl shadow-xl p-6 transform transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 relative overflow-hidden"
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setHoveredCard(index)}
      onMouseLeave={() => setHoveredCard(null)}
    >
      <div className={`absolute inset-0 bg-gradient-to-r ${gradient} opacity-0 hover:opacity-5 transition-opacity duration-300`}></div>
      
      <div className="flex items-center gap-3 mb-6 relative z-10">
        <div className={`bg-gradient-to-br ${gradient} p-3 rounded-2xl shadow-lg transform transition-transform ${hoveredCard === index ? 'scale-110 rotate-6' : ''}`}>
          <Icon className="w-7 h-7 text-white" />
        </div>
        <h2 className="text-2xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent">
          {title}
        </h2>
      </div>
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 rounded-2xl shadow-2xl border-2 border-blue-100">
          <p className="font-bold text-gray-800 mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} style={{ color: entry.color }} className="text-sm font-semibold">
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  // Datos para gráfico de distribución por tipo
  const distribucionTipo = [
    { name: 'Residencial', value: datos.filter(d => d.tipo === 'Residencial').length, color: '#3b82f6' },
    { name: 'Comercial', value: datos.filter(d => d.tipo === 'Comercial').length, color: '#8b5cf6' }
  ];

  // Datos para tendencia de consumo
  const tendenciaConsumo = datos.slice(0, 10).map(d => ({
    depto: d.numero,
    actual: d.consumo_por_habitante,
    proyectado: d.consumo_por_habitante * 1.15
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header Premium */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl shadow-2xl p-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full -ml-24 -mb-24"></div>
          <div className="relative z-10">
            <h1 className="text-4xl font-black mb-3 flex items-center gap-3">
              <Activity className="w-10 h-10 animate-pulse" />
              Análisis Avanzado de Consumo
            </h1>
            <p className="text-xl text-blue-100">Dashboard interactivo con métricas en tiempo real</p>
          </div>
        </div>


        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Distribución por Tipo */}
          <ChartCard 
            title="Distribución por Tipo" 
            icon={Home} 
            delay={0}
            gradient="from-cyan-500 to-blue-500"
            index={0}
          >
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={distribucionTipo}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  animationDuration={1000}
                >
                  {distribucionTipo.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Mapa de Calor */}
          <ChartCard 
            title="Mapa de Consumo Total" 
            icon={MapPin} 
            delay={50}
            gradient="from-violet-500 to-purple-500"
            index={1}
          >
            <ResponsiveContainer width="100%" height={300}>
              <ScatterChart>
                <defs>
                  <linearGradient id="scatterGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#ec4899" stopOpacity={0.8}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="numero" 
                  name="Depto"
                  tick={{ fill: '#6b7280', fontSize: 11 }}
                  axisLine={{ stroke: '#9ca3af' }}
                />
                <YAxis 
                  dataKey="consumo_total" 
                  name="Consumo"
                  tick={{ fill: '#6b7280' }}
                  axisLine={{ stroke: '#9ca3af' }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Scatter 
                  name="Consumo Total" 
                  data={datos} 
                  fill="url(#scatterGradient)"
                  shape="circle"
                />
              </ScatterChart>
            </ResponsiveContainer>
          </ChartCard>

        </div>

        {/* Tendencia y Consumo por Habitante */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Consumo por Habitante */}
          <ChartCard 
            title="Consumo por Habitante" 
            icon={Users} 
            delay={100}
            gradient="from-emerald-500 to-teal-500"
            index={2}
          >
            <ResponsiveContainer width="100%" height={350}>
              <AreaChart data={datos.slice(0, 10)}>
                <defs>
                  <linearGradient id="colorConsumo" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="numero" 
                  tick={{ fill: '#6b7280', fontSize: 11 }}
                  axisLine={{ stroke: '#9ca3af' }}
                />
                <YAxis 
                  tick={{ fill: '#6b7280' }}
                  axisLine={{ stroke: '#9ca3af' }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Area 
                  type="monotone" 
                  dataKey="consumo_por_habitante" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorConsumo)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>

          {/* Proyección vs Actual */}
          <ChartCard 
            title="Consumo Actual vs Proyectado" 
            icon={TrendingUp} 
            delay={150}
            gradient="from-orange-500 to-red-500"
            index={3}
          >
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={tendenciaConsumo}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="depto" 
                  tick={{ fill: '#6b7280', fontSize: 11 }}
                  axisLine={{ stroke: '#9ca3af' }}
                />
                <YAxis 
                  tick={{ fill: '#6b7280' }}
                  axisLine={{ stroke: '#9ca3af' }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="actual" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  dot={{ fill: '#3b82f6', r: 4 }}
                  name="Actual"
                />
                <Line 
                  type="monotone" 
                  dataKey="proyectado" 
                  stroke="#ef4444" 
                  strokeWidth={3}
                  strokeDasharray="5 5"
                  dot={{ fill: '#ef4444', r: 4 }}
                  name="Proyectado"
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

        </div>

        <DashboardInfo/>

      </div>
    </div>
  );
};

export default DashboardAnalisis;