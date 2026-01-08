// Métrica de exportación (refleja el Data Mart de Cerro Prieto)
export interface ExportMetric {
    fecha: string;           // ISO date string
    fundo: string;           // Sede (Santa Rita, La Pampa)
    variedad: string;        // Producto (Biloxi, Ventura, etc.)
    pais_destino: string;    // Cliente (China, USA, etc.)
    naviera: string;         // Transporte (Maersk, Hapag Lloyd, etc.)
    fob_total_usd: number;   // Dinero (valor FOB en USD)
    cantidad_kg: number;     // Volumen (peso en kilogramos)
}

// Tipos de widgets disponibles
export type WidgetType =
    | 'kpi-financial'      // KPI: FOB Total
    | 'kpi-volume'         // KPI: Volumen Total
    | 'trend-mixed'        // Tendencia: Barras + Línea
    | 'market-share'       // Donut: Distribución por país
    | 'variety-ranking';   // Bar horizontal: Top variedades

// Datos agregados para gráficos de tendencia mensual
export interface MonthlyData {
    month: string;
    fob_total_usd: number;
    cantidad_kg: number;
}

// Datos de participación de mercado por país
export interface CountryShare {
    pais: string;
    fob_total_usd: number;
    porcentaje: number;
}

// Ranking de variedades por volumen
export interface VarietyRank {
    variedad: string;
    cantidad_kg: number;
}
