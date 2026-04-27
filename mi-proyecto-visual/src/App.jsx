// Dashboard.jsx - Visualización de datos

import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

function Dashboard() {
  const [data, setData] = useState([]);
  
  useEffect(() => {
    // Simular datos (en producción vendría de API)
    const mockData = [
      { month: 'Ene', ventas: 4000 },
      { month: 'Feb', ventas: 3000 },
      { month: 'Mar', ventas: 5000 },
    ];
    setData(mockData);
  }, []);
  
  return (
    <div className="dashboard">
      <h1>Dashboard de Ventas</h1>
      <LineChart width={600} height={300} data={data}>
        <Line type="monotone" dataKey="ventas" stroke="#8                  884d8" />
        <CartesianGrid stroke="#ccc" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip />
      </LineChart>
    </div>
  );
}

export default Dashboard;