export async function fetchLines() {
  const res = await fetch(`${process.env.EXPO_PUBLIC_API_BASE}/ajax/lineas/getLineas.php`);
  if (!res.ok) {
    console.log('Algo salio mal');
    throw new Error('Error cargando líneas');
  }

  const data = await res.json();
  return data;
}
