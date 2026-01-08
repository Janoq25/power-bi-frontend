"use client";

import { Plus } from "lucide-react";
import { useDashboardStore } from "@/store/useDashboardStore";

export default function Header() {
    const addWidget = useDashboardStore((state) => state.addWidget);

    return (
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shadow-sm">
            <h1 className="text-xl font-semibold text-gray-800">
                Dashboard de Producción
            </h1>

            <button
                onClick={addWidget}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-sm"
            >
                <Plus size={20} />
                Agregar Widget
            </button>
        </header>
    );
}
