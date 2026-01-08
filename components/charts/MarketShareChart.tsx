"use client";

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { getExportsByCountry } from '@/utils/mockData';

const COLORS = ['#1d4ed8', '#059669', '#f59e0b', '#e11d48'];

export default function MarketShareChart() {
    const data = getExportsByCountry();

    // Formatear tooltip
    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            const item = payload[0].payload;
            return (
                <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
                    <p className="font-medium text-slate-900">{item.pais}</p>
                    <p className="text-sm text-slate-600">
                        ${(item.fob_total_usd / 1000000).toFixed(2)}M
                    </p>
                    <p className="text-sm text-slate-500">{item.porcentaje}%</p>
                </div>
            );
        }
        return null;
    };

    // Renderizar label personalizado
    const renderLabel = (entry: any) => {
        return `${entry.porcentaje}%`;
    };

    // Renderizar leyenda personalizada
    const renderLegend = (props: any) => {
        const { payload } = props;
        return (
            <div className="flex flex-col gap-2 text-sm">
                {payload.map((entry: any, index: number) => (
                    <div key={`legend-${index}`} className="flex items-center gap-2">
                        <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: entry.color }}
                        />
                        <span className="text-slate-700">
                            {entry.payload.pais}: ${(entry.payload.fob_total_usd / 1000000).toFixed(1)}M
                        </span>
                    </div>
                ))}
            </div>
        );
    };

    return (
        <ResponsiveContainer width="100%" height="100%">
            <PieChart>
                <Pie
                    data={data}
                    cx="50%"
                    cy="50%"
                    innerRadius="60%"
                    outerRadius="80%"
                    fill="#8884d8"
                    dataKey="fob_total_usd"
                    label={renderLabel}
                    labelLine={false}
                >
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend
                    content={renderLegend}
                    layout="vertical"
                    align="right"
                    verticalAlign="middle"
                />
            </PieChart>
        </ResponsiveContainer>
    );
}
