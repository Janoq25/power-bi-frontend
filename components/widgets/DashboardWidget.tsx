"use client";

import { X } from "lucide-react";
import { useDashboardStore } from "@/store/useDashboardStore";

interface DashboardWidgetProps {
    id: string;
    title: string;
}

export default function DashboardWidget({ id, title }: DashboardWidgetProps) {
    const removeWidget = useDashboardStore((state) => state.removeWidget);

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

            {/* Widget Body */}
            <div className="flex-1 flex items-center justify-center p-6">
                <p className="text-gray-400 text-sm">Espacio para gráfico</p>
            </div>
        </div>
    );
}
