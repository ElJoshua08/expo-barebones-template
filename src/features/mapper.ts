import { Line, RawLine, RawStop, Stop, StopType } from '@/types/types';

export function mapLine(raw: RawLine): Line {
  return {
    isLooped: raw.circular === '1',
    crc: raw.crc,
    id: raw.id,
    name: raw.nombre,
    stops: raw.paradas.map(mapStop),
  };
}

function mapStop(raw: RawStop): Stop {
  return {
    code: raw.codigo,
    distance: Number(raw.distancia),
    id: raw.id,
    lineId: raw.idLinea,
    latitude: Number(raw.latitud),
    longitude: Number(raw.longitud),
    name: cleanName(raw.nombre),
    order: Number(raw.orden),
    direction: raw.sentido === '1',
    stopType: mapStopType(raw.tipo),
  };
}

function mapStopType(tipo: string): StopType {
  if (tipo === 'Inicio') return 'Start';
  if (tipo === 'Fin') return 'End';
  return '';
}

function cleanName(name: string): string {
  return name.trim().replace(/\n/g, '');
}
