import { useState } from 'react'
import { useEffect } from 'react'
import { fetchProjectMetrics } from './api'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import GraficoDeBarras from './GraficoDeBarras';
import './App.css'

function App() {

  const [projectMetrics, setProjectMetrics] = useState<any[]>([])

  // Puedes cargar las métricas en un useEffect más adelante
  useEffect(() => {
    fetchProjectMetrics().then(data => setProjectMetrics(data));
  }, []);
  
  return (
    <>
      
      <h1>Dashboard de Proyectos</h1>
      <GraficoDeBarras titulo="Tareas Completadas por Proyecto" datos={projectMetrics} />

      <div style={{ margin: '32px 0' }}>
        <h2>Bugs Reportados por Proyecto</h2>
        <LineChart width={500} height={300} data={projectMetrics}>
          <XAxis dataKey="nombre" />
          <YAxis />
          <CartesianGrid stroke="#ccc" />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="bugsReportados" stroke="#ff7300" />
        </LineChart>
      </div>
     
    </>
  )
}

export default App
