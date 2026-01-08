"use client";

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getExportsByVariety } from '@/utils/mockData';

export default function VarietyRankingChart() {
    const data = getExportsByVariety();

    // Formatear tooltip
    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
                    <p className="font-medium text-slate-900">{payload[0].payload.variedad}</p>
                    <p className="text-sm text-emerald-600">
                        {(payload[0].value / 1000).toFixed(0)}K kg
                    </p>
                </div>
            );
        }
        return null;
    };

    // Formatear eje X (volumen en miles)
    const formatVolume = (value: number) => `${(value / 1000).toFixed(0)}K`;

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart
                data={data}
                layout="vertical"
                margin={{ top: 20, right: 30, left: 80, bottom: 20 }}
            >
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis
                    type="number"
                    tick={{ fontSize: 12, fill: '#64748b' }}
                    tickFormatter={formatVolume}
                />
                <YAxis
                    type="category"
                    dataKey="variedad"
                    tick={{ fontSize: 12, fill: '#64748b' }}
                    width={70}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                    dataKey="cantidad_kg"
                    fill="#059669"
                    radius={[0, 4, 4, 0]}
                />
            </BarChart>
        </ResponsiveContainer>
    );
}
