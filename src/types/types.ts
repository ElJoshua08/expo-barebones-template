export interface RawLine {
  circular: string; // "0" | "1"
  crc: string;
  id: string;
  nombre: string;
  ok: string; // "1"
  paradas: RawStop[];
}

export interface RawStop {
  codigo: string;
  distancia: string; // can be negative, still string
  id: string;
  idLinea: string;
  latitud: string;
  longitud: string;
  nombre: string;
  orden: string;
  sentido: string; // "0" | "1"
  tipo: string; // "Inicio" | "Fin" | ""
}

export interface Line {
  isLooped: boolean;
  crc: string;
  id: string;
  name: string;
  stops: Stop[];
}

export interface Stop {
  code: string;
  distance: number;
  id: string;
  lineId: string;
  latitude: number;
  longitude: number;
  name: string;
  order: number;
  direction: boolean;
  stopType: StopType;
}

export type StopType = 'Start' | 'End' | '';
