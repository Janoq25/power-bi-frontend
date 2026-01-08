"use client";

import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getMonthlyTrends } from '@/utils/mockData';

export default function ExportTrendChart() {
    const data = getMonthlyTrends();

    // Formatear tooltip
    const CustomTooltip = ({ active, payload }: any) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
                    <p className="font-medium text-slate-900 mb-2">{payload[0].payload.month}</p>
                    <p className="text-sm text-blue-700">
                        FOB: ${(payload[1].value / 1000000).toFixed(2)}M
                    </p>
                    <p className="text-sm text-emerald-600">
                        Volumen: {(payload[0].value / 1000).toFixed(0)}K kg
                    </p>
                </div>
            );
        }
        return null;
    };

    // Formatear eje Y de FOB (millones)
    const formatFOB = (value: number) => `$${(value / 1000000).toFixed(1)}M`;

    // Formatear eje Y de volumen (miles)
    const formatVolume = (value: number) => `${(value / 1000).toFixed(0)}K`;

    return (
        <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis
                    dataKey="month"
                    tick={{ fontSize: 12, fill: '#64748b' }}
                    angle={-45}
                    textAnchor="end"
                    height={80}
                />
                <YAxis
                    yAxisId="left"
                    tick={{ fontSize: 12, fill: '#059669' }}
                    tickFormatter={formatVolume}
                    label={{ value: 'Volumen (kg)', angle: -90, position: 'insideLeft', fill: '#059669' }}
                />
                <YAxis
                    yAxisId="right"
                    orientation="right"
                    tick={{ fontSize: 12, fill: '#1d4ed8' }}
                    tickFormatter={formatFOB}
                    label={{ value: 'FOB (USD)', angle: 90, position: 'insideRight', fill: '#1d4ed8' }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                    wrapperStyle={{ paddingTop: '10px' }}
                    iconType="line"
                />
                <Bar
                    yAxisId="left"
                    dataKey="cantidad_kg"
                    fill="#059669"
                    name="Volumen (kg)"
                    radius={[4, 4, 0, 0]}
                />
                <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="fob_total_usd"
                    stroke="#1d4ed8"
                    strokeWidth={3}
                    name="FOB Total (USD)"
                    dot={{ fill: '#1d4ed8', r: 4 }}
                    activeDot={{ r: 6 }}
                />
            </ComposedChart>
        </ResponsiveContainer>
    );
}
