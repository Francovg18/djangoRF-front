import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDepartamentosInfo } from "../../redux/dashboardSlice";
import { Building2, Users, Home, AlertTriangle, TrendingUp } from "lucide-react";
import DepartamentosTable from '../DepartamentosTable';
import React from "react";

const DashboardDepartamentos = () => {
  const dispatch = useDispatch();
  const { departamentos, loading, error } = useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(fetchDepartamentosInfo());
  }, [dispatch]);

  const safeDepartamentos = Array.isArray(departamentos) ? departamentos : [];
  const totalDepartamentos = safeDepartamentos.length;
  const departamentosOcupados = safeDepartamentos.filter(d => d.ocupado).length;
  const departamentosLibres = totalDepartamentos - departamentosOcupados;
  const porcentajeOcupacion = totalDepartamentos > 0 ? Math.round((departamentosOcupados / totalDepartamentos) * 100) : 0;

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12 bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-2 border-slate-200 border-t-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-red-100 max-w-md mx-auto">
          <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <p className="text-lg text-red-600 font-medium text-center">Error: {error}</p>
        </div>
      </div>
    );
  }

  const KPICard = ({ icon: Icon, title, value, subtitle, color, delay }) => (
    <div 
      className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100"
      style={{ 
        animation: `slideUp 0.6s ease-out ${delay}ms backwards`
      }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-slate-600 text-sm font-medium mb-1">{title}</p>
          <p className="text-4xl font-bold text-slate-900">{value}</p>
          {subtitle && <p className="text-slate-500 text-xs mt-2">{subtitle}</p>}
        </div>
        <div className={`${color} p-3 rounded-xl`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );

  const DepartamentoCard = ({ dept, index }) => {
    const isOcupado = dept.ocupado;
    
    return (
      <div 
        className={`rounded-2xl p-6 border transition-all duration-300 hover:shadow-lg overflow-hidden ${
          isOcupado 
            ? 'bg-white border-emerald-100 hover:border-emerald-300' 
            : 'bg-white border-slate-100 hover:border-slate-300'
        }`}
        style={{ 
          animation: `slideUp 0.6s ease-out ${300 + index * 40}ms backwards`
        }}
      >
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-lg ${isOcupado ? 'bg-emerald-50' : 'bg-slate-50'}`}>
              <Home className={`w-5 h-5 ${isOcupado ? 'text-emerald-600' : 'text-slate-400'}`} />
            </div>
            <div>
              <p className="text-slate-500 text-xs font-medium">Departamento</p>
              <p className="text-xl font-bold text-slate-900">{dept.numero}</p>
            </div>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
            isOcupado 
              ? 'bg-emerald-100 text-emerald-700' 
              : 'bg-slate-100 text-slate-600'
          }`}>
            {isOcupado ? 'Ocupado' : 'Disponible'}
          </div>
        </div>

        {isOcupado && (
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-slate-400" />
              <span className="text-sm text-slate-600">
                <span className="font-semibold text-slate-900">{dept.habitantes}</span> habitantes
              </span>
            </div>
            <div className="flex items-start gap-2">
              <Building2 className="w-4 h-4 text-slate-400 mt-0.5" />
              <span className="text-sm text-slate-600">
                {dept.inquilino || 'No asignado'}
              </span>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white p-2">
      <div className="mt-8">
          <DepartamentosTable />
        </div>

      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-4xl font-bold text-slate-900">Departamentos</h1>
          <p className="text-slate-500">Gestión y monitoreo de unidades residenciales</p>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <KPICard 
            icon={Building2}
            title="Total de Departamentos"
            value={totalDepartamentos}
            color="bg-blue-600"
            delay={0}
          />
          <KPICard 
            icon={Users}
            title="Ocupados"
            value={departamentosOcupados}
            subtitle={`${porcentajeOcupacion}% de ocupación`}
            color="bg-emerald-600"
            delay={100}
          />
          <KPICard 
            icon={Home}
            title="Disponibles"
            value={departamentosLibres}
            subtitle={`${100 - porcentajeOcupacion}% disponible`}
            color="bg-amber-600"
            delay={200}
          />
          <KPICard 
            icon={TrendingUp}
            title="Ocupación"
            value={`${porcentajeOcupacion}%`}
            color="bg-purple-600"
            delay={300}
          />
        </div>

        {/* Departamentos Grid */}
        <div>
          <h2 className="text-lg font-semibold text-slate-900 mb-4">Estado de Unidades</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {safeDepartamentos.map((dept, index) => (
              <DepartamentoCard key={dept.id} dept={dept} index={index} />
            ))}
          </div>
        </div>

        {safeDepartamentos.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-slate-100">
            <Building2 className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <p className="text-slate-500 text-lg">No hay departamentos registrados</p>
          </div>
        )}

        
      </div>
    </div>
  );
};

export default DashboardDepartamentos;