import './App.css';
import DashboardP from './pages/DashboardP'
import React from "react";
import ChatBot from './pages/ChatBot';
import Header from './components/Header';
function App() {
  return (
    <>
      <Header/>
      <DashboardP />
      <ChatBot />
    </>
  );
}

export default App;
