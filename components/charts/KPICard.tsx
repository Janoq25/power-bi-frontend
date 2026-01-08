"use client";

interface KPICardProps {
    title: string;
    value: number;
    format: 'currency' | 'number';
    trend?: number; // Porcentaje de cambio
    unit?: string;
}

export default function KPICard({ title, value, format, trend, unit }: KPICardProps) {
    // Formatear valor según tipo
    const formatValue = () => {
        if (format === 'currency') {
            // Convertir a millones
            const millions = value / 1000000;
            return `$${millions.toFixed(1)}M`;
        } else {
            // Formatear número con separadores de miles
            const thousands = value / 1000;
            return `${thousands.toFixed(0)}K`;
        }
    };

    // Determinar color y símbolo de tendencia
    const getTrendColor = () => {
        if (!trend) return '';
        return trend > 0 ? 'text-emerald-500' : 'text-red-500';
    };

    const getTrendIcon = () => {
        if (!trend) return null;
        return trend > 0 ? '↑' : '↓';
    };

    return (
        <div className="h-full flex flex-col items-center justify-center p-6">
            {/* Título */}
            <h3 className="text-slate-700 text-sm font-medium mb-2 text-center">
                {title}
            </h3>

            {/* Valor principal */}
            <div className="text-4xl font-bold text-slate-900 mb-2">
                {formatValue()}
                {unit && <span className="text-2xl text-slate-600 ml-1">{unit}</span>}
            </div>

            {/* Badge de tendencia */}
            {trend !== undefined && (
                <div className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${getTrendColor()}`}>
                    <span>{getTrendIcon()}</span>
                    <span>{Math.abs(trend)}%</span>
                </div>
            )}
        </div>
    );
}
