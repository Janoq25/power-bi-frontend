"use client";

import { X } from "lucide-react";
import { useDashboardStore } from "@/store/useDashboardStore";
import type { WidgetType } from "@/types/analytics";
import KPICard from "@/components/charts/KPICard";
import ExportTrendChart from "@/components/charts/ExportTrendChart";
import MarketShareChart from "@/components/charts/MarketShareChart";
import VarietyRankingChart from "@/components/charts/VarietyRankingChart";
import { getTotalFOB, getTotalVolume, getTrend } from "@/utils/mockData";

interface DashboardWidgetProps {
    id: string;
    title: string;
    type: WidgetType;
}

export default function DashboardWidget({ id, title, type }: DashboardWidgetProps) {
    const removeWidget = useDashboardStore((state) => state.removeWidget);

    // Renderizar gráfico según tipo
    const renderChart = () => {
        switch (type) {
            case 'kpi-financial':
                return (
                    <KPICard
                        title="FOB Total Exportado"
                        value={getTotalFOB()}
                        format="currency"
                        trend={getTrend('fob')}
                    />
                );
            case 'kpi-volume':
                return (
                    <KPICard
                        title="Volumen Total Exportado"
                        value={getTotalVolume()}
                        format="number"
                        unit="kg"
                        trend={getTrend('volume')}
                    />
                );
            case 'trend-mixed':
                return <ExportTrendChart />;
            case 'market-share':
                return <MarketShareChart />;
            case 'variety-ranking':
                return <VarietyRankingChart />;
            default:
                return <p className="text-gray-400 text-sm">Espacio para gráfico</p>;
        }
    };

    return (
        <div className="h-full bg-white rounded-lg shadow-sm border border-gray-200 flex flex-col overflow-hidden">
            {/* Widget Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 bg-gray-50">
                <h3 className="font-medium text-gray-800">{title}</h3>
                <button
                    onClick={() => removeWidget(id)}
                    className="p-1 hover:bg-gray-200 rounded transition-colors text-gray-600 hover:text-gray-800"
                    aria-label="Eliminar widget"
                >
                    <X size={16} />
                </button>
            </div>

            {/* Widget Body - CRITICAL: Must have explicit height for ResponsiveContainer */}
            <div className="flex-1 overflow-hidden">
                {renderChart()}
            </div>
        </div>
    );
}
