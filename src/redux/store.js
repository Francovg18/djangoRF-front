import { configureStore } from '@reduxjs/toolkit';
import cursoReducer from './cursoSlice';
import userReducer from './userSlice';
import departamentosReducer from './departamentosSlice';
import dashboardSliceReducer from './dashboardSlice';
const store = configureStore({
    reducer: {
        user: userReducer,
        curso: cursoReducer,
        departamentos: departamentosReducer,
        dashboard: dashboardSliceReducer,
    },
});

export default store; 

