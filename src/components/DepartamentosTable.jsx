import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDepartamentosInfo } from "../redux/departamentosSlice";
import {
  Building2,
  Droplets,
  Zap,
  Flame,
  Users,
  AlertTriangle,
  TrendingUp,
  Filter,
  Download,
} from "lucide-react";

const DepartamentosTable = () => {
  const dispatch = useDispatch();
  const { data, loading } = useSelector((state) => state.departamentos);
  const [filteredData, setFilteredData] = useState([]);
  const [sortBy, setSortBy] = useState("torre");

  useEffect(() => {
    dispatch(fetchDepartamentosInfo());
  }, [dispatch]);

  useEffect(() => {
    if (data && data.length > 0) {
      const sorted = [...data].sort((a, b) => {
        if (sortBy === "torre") return a.torre.localeCompare(b.torre);
        if (sortBy === "morosidad") return b.morosidad_total - a.morosidad_total;
        if (sortBy === "habitantes") return b.habitantes - a.habitantes;
        return 0;
      });
      setFilteredData(sorted);
    }
  }, [data, sortBy]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
          <p className="text-gray-600 font-medium">Cargando información...</p>
        </div>
      </div>
    );
  }

  const getRiskColor = (nivel) => {
    const map = {
      alto: "bg-red-100 text-red-700 border border-red-300",
      medio: "bg-yellow-100 text-yellow-700 border border-yellow-300",
      bajo: "bg-green-100 text-green-700 border border-green-300",
    };
    return map[nivel] || map.bajo;
  };

  const StatCard = ({ icon: Icon, label, value, color, bgColor }) => (
    <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-300">
      <div className="flex items-center gap-4">
        <div className={`p-3 rounded-xl ${bgColor}`}>
          <Icon size={24} className={color} />
        </div>
        <div>
          <p className="text-gray-500 text-sm font-medium">{label}</p>
          <p className="text-gray-900 text-2xl font-bold mt-1">{value}</p>
        </div>
      </div>
    </div>
  );

  const totalHabitantes = data.reduce((acc, d) => acc + d.habitantes, 0);
  const totalMorosidad = data.reduce((acc, d) => acc + d.morosidad_total, 0);
  const avgPagos = data.length > 0 ? (data.reduce((acc, d) => acc + d.pagos_total, 0) / data.length).toFixed(2) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mb-2">
          <div>
            <h1 className="text-4xl font-black text-gray-900">Información de Departamentos</h1>
            <p className="text-gray-500 mt-1">Gestión integral de unidades residenciales y consumos</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          icon={Users}
          label="Total Habitantes"
          value={totalHabitantes}
          color="text-blue-600"
          bgColor="bg-blue-100"
        />
        <StatCard
          icon={AlertTriangle}
          label="Morosidad Total"
          value={`$${totalMorosidad.toLocaleString()}`}
          color="text-red-600"
          bgColor="bg-red-100"
        />
        <StatCard
          icon={TrendingUp}
          label="Promedio Pagos"
          value={`$${avgPagos}`}
          color="text-green-600"
          bgColor="bg-green-100"
        />
        <StatCard
          icon={Building2}
          label="Total Departamentos"
          value={data.length}
          color="text-purple-600"
          bgColor="bg-purple-100"
        />
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6 justify-between">
        <div className="flex items-center gap-3">
          <Filter size={20} className="text-gray-400" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white border-2 border-gray-200 text-gray-700 px-4 py-2.5 rounded-lg hover:border-blue-400 transition-all focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 font-medium"
          >
            <option value="torre">Ordenar por Torre</option>
            <option value="morosidad">Ordenar por Morosidad</option>
            <option value="habitantes">Ordenar por Habitantes</option>
          </select>
        </div>
        <button className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-2.5 rounded-lg transition-all font-semibold shadow-lg hover:shadow-xl">
          <Download size={18} />
          Exportar
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border-2 border-gray-200 shadow-xl bg-white">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-gray-50 to-gray-100 border-b-2 border-gray-200">
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Torre</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Número</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Habitantes</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Medidores</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Consumo</th>
              <th className="px-6 py-4 text-right text-sm font-bold text-gray-700">Morosidad</th>
              <th className="px-6 py-4 text-right text-sm font-bold text-gray-700">Pagos</th>
              <th className="px-6 py-4 text-left text-sm font-bold text-gray-700">Alertas</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredData.map((dep, index) => (
              <tr
                key={index}
                className="hover:bg-blue-50 transition-colors duration-200"
              >
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-full font-bold text-sm shadow-md">
                    {dep.torre}
                  </span>
                </td>
                <td className="px-6 py-4 text-gray-900 font-bold text-lg">{dep.numero}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-gray-700 font-semibold">
                    <Users size={18} className="text-blue-500" />
                    {dep.habitantes}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <div className="flex items-center gap-1.5 text-blue-700 bg-blue-100 px-3 py-1.5 rounded-lg border border-blue-200">
                      <Droplets size={16} />
                      <span className="text-xs font-bold">{dep.medidores.agua}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-yellow-700 bg-yellow-100 px-3 py-1.5 rounded-lg border border-yellow-200">
                      <Zap size={16} />
                      <span className="text-xs font-bold">{dep.medidores.luz}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-orange-700 bg-orange-100 px-3 py-1.5 rounded-lg border border-orange-200">
                      <Flame size={16} />
                      <span className="text-xs font-bold">{dep.medidores.gas}</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-100">
                      <div className="flex items-center gap-2">
                        <Droplets size={14} className="text-blue-600" />
                        <span className="text-xs font-medium text-gray-600">Agua</span>
                      </div>
                      <span className="text-sm font-bold text-blue-700">{dep.consumo.total_agua}</span>
                    </div>
                    <div className="flex items-center justify-between bg-yellow-50 px-3 py-1.5 rounded-lg border border-yellow-100">
                      <div className="flex items-center gap-2">
                        <Zap size={14} className="text-yellow-600" />
                        <span className="text-xs font-medium text-gray-600">Luz</span>
                      </div>
                      <span className="text-sm font-bold text-yellow-700">{dep.consumo.total_luz}</span>
                    </div>
                    <div className="flex items-center justify-between bg-orange-50 px-3 py-1.5 rounded-lg border border-orange-100">
                      <div className="flex items-center gap-2">
                        <Flame size={14} className="text-orange-600" />
                        <span className="text-xs font-medium text-gray-600">Gas</span>
                      </div>
                      <span className="text-sm font-bold text-orange-700">{dep.consumo.total_gas}</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="inline-flex px-4 py-1.5 bg-red-100 text-red-700 rounded-lg font-bold text-sm border-2 border-red-300">
                    ${dep.morosidad_total.toLocaleString()}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <span className="inline-flex px-4 py-1.5 bg-green-100 text-green-700 rounded-lg font-bold text-sm border-2 border-green-300">
                    ${dep.pagos_total.toLocaleString()}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-2">
                    {dep.alertas && dep.alertas.length > 0 ? (
                      dep.alertas.map((a, idx) => (
                        <span
                          key={idx}
                          className={`px-3 py-1 rounded-lg text-xs font-bold ${getRiskColor(a.nivel_riesgo)}`}
                        >
                          {a.nivel_riesgo}: {a.total}
                        </span>
                      ))
                    ) : (
                      <span className="text-gray-400 text-xs font-medium">Sin alertas</span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex items-center justify-between text-gray-500 text-sm bg-white px-6 py-4 rounded-lg border border-gray-200">
        <p className="font-medium">Total de registros: <span className="font-bold text-gray-900">{filteredData.length}</span> departamentos</p>
        <p className="font-medium">Última actualización: <span className="font-bold text-gray-900">{new Date().toLocaleDateString()}</span></p>
      </div>
    </div>
  );
};

export default DepartamentosTable;