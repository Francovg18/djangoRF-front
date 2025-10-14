import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRankingRiesgo } from "../../redux/dashboardSlice";
import { Award, AlertTriangle } from "lucide-react";

const RISK_COLORS = {
  Bajo: "#10b981",
  Medio: "#f59e0b",
  Alto: "#ef4444"
};

const DashboardInfo = () => {
  const dispatch = useDispatch();
  const { rankingRiesgo, loading, error } = useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(fetchRankingRiesgo());
  }, [dispatch]);

  const safeRankingRiesgo = Array.isArray(rankingRiesgo) ? rankingRiesgo : [];

  if (loading) {
    return (
      <div className="flex items-center justify-center p-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white p-8 rounded-2xl shadow-lg border-l-4 border-red-500">
        <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
        <p className="text-xl text-red-600 font-semibold text-center">Error: {error}</p>
      </div>
    );
  }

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

  return (
    <div className="space-y-6">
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
  );
};

export default DashboardInfo;
