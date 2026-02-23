export async function fetchProjectMetrics() {
  // Simula una llamada de red con un retraso de 1 segundo
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Datos simulados de proyectos
  return [
    {
      nombre: "Proyecto Alpha",
      tareasCompletadas: 15,
      bugsReportados: 3,
      horasRegistradas: 120
    },
    {
      nombre: "Proyecto Beta",
      tareasCompletadas: 22,
      bugsReportados: 1,
      horasRegistradas: 95
    },
    {
      nombre: "Proyecto Gamma",
      tareasCompletadas: 8,
      bugsReportados: 5,
      horasRegistradas: 60
    }
  ];
}