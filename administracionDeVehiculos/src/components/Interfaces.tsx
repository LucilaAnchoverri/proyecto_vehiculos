export interface Vehiculo {
  id: string;
  marca: string;
  modelo: string;
  anio: number;
  patente: string;
  seguroVto: string;   
  patenteVto: string;  
}

export interface Mantenimiento {
  id: string;
  vehiculoId: string;
  tipo: string;
  fechaRealizado: string;
  kmActual: number;
  proximaFecha?: string;
  observaciones?: string;
}
