export async function fetchStopTimeEstimation(stopCode: string) {
  const res = await fetch(
    `${process.env.EXPO_PUBLIC_API_BASE}/widgets/parada/estimacion.php?codigoParada=${stopCode}`
  );
  if (!res.ok) throw new Error('Error cargando estimación');
  return await res.json();
}
