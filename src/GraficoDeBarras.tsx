import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import React from 'react';

interface GraficoDeBarrasProps {
  titulo: string;
  datos: any[];
}

const GraficoDeBarras: React.FC<GraficoDeBarrasProps> = ({ titulo, datos }) => (
  <div style={{ margin: '32px 0' }}>
    <h2>{titulo}</h2>
    <BarChart width={500} height={300} data={datos}>
      <XAxis dataKey="nombre" />
      <YAxis />
      <CartesianGrid stroke="#ccc" />
      <Tooltip />
      <Legend />
      <Bar dataKey="tareasCompletadas" fill="#8884d8" />
    </BarChart>
  </div>
);

export default GraficoDeBarras;
