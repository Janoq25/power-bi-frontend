import type { ExportMetric, MonthlyData, CountryShare, VarietyRank } from '@/types/analytics';

// Catálogos de datos de Cerro Prieto
const VARIEDADES = ['Biloxi', 'Ventura', 'Rocio', 'Hass', 'Red Globe'];
const PAISES = ['China', 'USA', 'Netherlands', 'UK'];
const FUNDOS = ['Santa Rita', 'La Pampa'];
const NAVIERAS = ['Maersk', 'Hapag Lloyd', 'MSC', 'CMA CGM'];

// Generar datos mensuales de exportación (últimos 12 meses)
const generateMonthlyExportData = (): ExportMetric[] => {
    const data: ExportMetric[] = [];
    const now = new Date();

    for (let i = 11; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const month = date.toISOString().split('T')[0];

        // Generar múltiples registros por mes (diferentes combinaciones)
        for (let j = 0; j < 20; j++) {
            data.push({
                fecha: month,
                fundo: FUNDOS[Math.floor(Math.random() * FUNDOS.length)],
                variedad: VARIEDADES[Math.floor(Math.random() * VARIEDADES.length)],
                pais_destino: PAISES[Math.floor(Math.random() * PAISES.length)],
                naviera: NAVIERAS[Math.floor(Math.random() * NAVIERAS.length)],
                fob_total_usd: Math.floor(Math.random() * 50000) + 20000, // $20K - $70K por envío
                cantidad_kg: Math.floor(Math.random() * 15000) + 5000,    // 5K - 20K kg por envío
            });
        }
    }

    return data;
};

// Dataset principal
const monthlyExportData = generateMonthlyExportData();

// Función auxiliar para formatear mes
const formatMonth = (dateString: string): string => {
    const date = new Date(dateString);
    const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
    return `${months[date.getMonth()]} ${date.getFullYear()}`;
};

// Obtener tendencias mensuales agregadas
export const getMonthlyTrends = (): MonthlyData[] => {
    const monthlyMap = new Map<string, { fob: number; kg: number }>();

    monthlyExportData.forEach(record => {
        const month = formatMonth(record.fecha);
        const existing = monthlyMap.get(month) || { fob: 0, kg: 0 };
        monthlyMap.set(month, {
            fob: existing.fob + record.fob_total_usd,
            kg: existing.kg + record.cantidad_kg,
        });
    });

    return Array.from(monthlyMap.entries())
        .map(([month, data]) => ({
            month,
            fob_total_usd: Math.round(data.fob),
            cantidad_kg: Math.round(data.kg),
        }))
        .slice(-12); // Últimos 12 meses
};

// Obtener participación de mercado por país
export const getExportsByCountry = (): CountryShare[] => {
    const countryMap = new Map<string, number>();
    let total = 0;

    monthlyExportData.forEach(record => {
        const existing = countryMap.get(record.pais_destino) || 0;
        countryMap.set(record.pais_destino, existing + record.fob_total_usd);
        total += record.fob_total_usd;
    });

    return Array.from(countryMap.entries())
        .map(([pais, fob]) => ({
            pais,
            fob_total_usd: Math.round(fob),
            porcentaje: Math.round((fob / total) * 100),
        }))
        .sort((a, b) => b.fob_total_usd - a.fob_total_usd);
};

// Obtener ranking de variedades por volumen
export const getExportsByVariety = (): VarietyRank[] => {
    const varietyMap = new Map<string, number>();

    monthlyExportData.forEach(record => {
        const existing = varietyMap.get(record.variedad) || 0;
        varietyMap.set(record.variedad, existing + record.cantidad_kg);
    });

    return Array.from(varietyMap.entries())
        .map(([variedad, kg]) => ({
            variedad,
            cantidad_kg: Math.round(kg),
        }))
        .sort((a, b) => b.cantidad_kg - a.cantidad_kg)
        .slice(0, 5); // Top 5
};

// Obtener FOB total
export const getTotalFOB = (): number => {
    return Math.round(
        monthlyExportData.reduce((sum, record) => sum + record.fob_total_usd, 0)
    );
};

// Obtener volumen total
export const getTotalVolume = (): number => {
    return Math.round(
        monthlyExportData.reduce((sum, record) => sum + record.cantidad_kg, 0)
    );
};

// Calcular tendencia (comparación últimos 2 meses)
export const getTrend = (type: 'fob' | 'volume'): number => {
    const trends = getMonthlyTrends();
    if (trends.length < 2) return 0;

    const current = type === 'fob' ? trends[trends.length - 1].fob_total_usd : trends[trends.length - 1].cantidad_kg;
    const previous = type === 'fob' ? trends[trends.length - 2].fob_total_usd : trends[trends.length - 2].cantidad_kg;

    return Math.round(((current - previous) / previous) * 100);
};
