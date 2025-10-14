// src/redux/dashboardSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API = import.meta.env.VITE_API_BASE_URL;

// ============================================================
// 🌐 ASYNC THUNKS
// ============================================================

// General
export const fetchResumenGeneral = createAsyncThunk(
  "dashboard/fetchResumenGeneral",
  async () => {
    const res = await axios.get(`${API}/dashboard/resumen-general/`);
    return res.data;
  }
);

// Consumo
export const fetchConsumoPorServicio = createAsyncThunk(
  "dashboard/fetchConsumoPorServicio",
  async () => {
    const res = await axios.get(`${API}/dashboard/consumo-servicio/`);
    return res.data;
  }
);

export const fetchTopDepartamentos = createAsyncThunk(
  "dashboard/fetchTopDepartamentos",
  async () => {
    const res = await axios.get(`${API}/dashboard/consumo-top/`);
    return res.data;
  }
);

export const fetchMapaCalorConsumo = createAsyncThunk(
  "dashboard/fetchMapaCalorConsumo",
  async () => {
    const res = await axios.get(`${API}/dashboard/consumo-mapa-calor/`);
    return res.data;
  }
);

export const fetchConsumoPorHabitante = createAsyncThunk(
  "dashboard/fetchConsumoPorHabitante",
  async () => {
    const res = await axios.get(`${API}/dashboard/consumo-por-habitante/`);
    return res.data;
  }
);

// Morosidad / Pagos
export const fetchMorosidadPorEstado = createAsyncThunk(
  "dashboard/fetchMorosidadPorEstado",
  async () => {
    const res = await axios.get(`${API}/dashboard/morosidad-estado/`);
    return res.data;
  }
);

export const fetchMorosidadVsPagos = createAsyncThunk(
  "dashboard/fetchMorosidadVsPagos",
  async () => {
    const res = await axios.get(`${API}/dashboard/morosidad-vs-pagos/`);
    return res.data;
  }
);

export const fetchDeudaMensual = createAsyncThunk(
  "dashboard/fetchDeudaMensual",
  async () => {
    const res = await axios.get(`${API}/dashboard/deuda-mensual/`);
    return res.data;
  }
);

export const fetchPagosTiempo = createAsyncThunk(
  "dashboard/fetchPagosTiempo",
  async () => {
    const res = await axios.get(`${API}/dashboard/pagos-tiempo/`);
    return res.data;
  }
);

// Alertas / Riesgo
export const fetchAlertasPorRiesgo = createAsyncThunk(
  "dashboard/fetchAlertasPorRiesgo",
  async () => {
    const res = await axios.get(`${API}/dashboard/alertas-riesgo/`);
    return res.data;
  }
);

export const fetchRankingRiesgo = createAsyncThunk(
  "dashboard/fetchRankingRiesgo",
  async () => {
    const res = await axios.get(`${API}/dashboard/ranking-riesgo/`);
    return res.data;
  }
);

export const fetchRiesgoMorosidad = createAsyncThunk(
  "dashboard/fetchRiesgoMorosidad",
  async () => {
    const res = await axios.get(`${API}/dashboard/morosidad-riesgo/`);
    return res.data;
  }
);

// Departamentos
export const fetchDepartamentosInfo = createAsyncThunk(
  "dashboard/fetchDepartamentosInfo",
  async () => {
    const res = await axios.get(`${API}/dashboard/departamentos-info/`);
    return res.data;
  }
);

// ============================================================
// 🌟 SLICE
// ============================================================

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState: {
    resumen: {},
    consumo: {},
    consumoPorHabitante: [],
    mapaCalor: [],
    morosidad: [],
    morosidadVsPagos: [],
    deudaMensual: [],
    pagos: [],
    alertas: [],
    rankingRiesgo: [],
    riesgoMorosidad: {},
    topDepartamentos: [],
    departamentos: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // ========================================================
      // Consumo
      // ========================================================
      .addCase(fetchConsumoPorServicio.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchConsumoPorServicio.fulfilled, (state, action) => {
        state.loading = false;
        state.consumo = action.payload;
      })
      .addCase(fetchConsumoPorServicio.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      .addCase(fetchTopDepartamentos.fulfilled, (state, action) => {
        state.topDepartamentos = action.payload;
      })
      .addCase(fetchMapaCalorConsumo.fulfilled, (state, action) => {
        state.mapaCalor = action.payload;
      })
      .addCase(fetchConsumoPorHabitante.fulfilled, (state, action) => {
        state.consumoPorHabitante = action.payload;
      })

      // ========================================================
      // Morosidad / Pagos
      // ========================================================
      .addCase(fetchMorosidadPorEstado.fulfilled, (state, action) => {
        state.morosidad = action.payload;
      })
      .addCase(fetchMorosidadVsPagos.fulfilled, (state, action) => {
        state.morosidadVsPagos = action.payload;
      })
      .addCase(fetchDeudaMensual.fulfilled, (state, action) => {
        state.deudaMensual = action.payload;
      })
      .addCase(fetchPagosTiempo.fulfilled, (state, action) => {
        state.pagos = action.payload;
      })

      // ========================================================
      // Alertas / Riesgo
      // ========================================================
      .addCase(fetchAlertasPorRiesgo.fulfilled, (state, action) => {
        state.alertas = action.payload;
      })
      .addCase(fetchRankingRiesgo.fulfilled, (state, action) => {
        state.rankingRiesgo = action.payload;
      })
      .addCase(fetchRiesgoMorosidad.fulfilled, (state, action) => {
        state.riesgoMorosidad = action.payload;
      })

      // ========================================================
      // General / Departamentos
      // ========================================================
      .addCase(fetchResumenGeneral.fulfilled, (state, action) => {
        state.resumen = action.payload;
      })
      .addCase(fetchDepartamentosInfo.fulfilled, (state, action) => {
        state.departamentos = action.payload;
      });
  },
});

export default dashboardSlice.reducer;
