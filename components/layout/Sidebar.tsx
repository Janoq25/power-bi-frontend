"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Sidebar() {
    const [isCollapsed, setIsCollapsed] = useState(false);

    return (
        <aside
            className={`bg-slate-900 text-white transition-all duration-300 flex flex-col ${isCollapsed ? "w-16" : "w-60"
                }`}
        >
            {/* Header with toggle button */}
            <div className="h-16 flex items-center justify-between px-4 border-b border-slate-700">
                {!isCollapsed && (
                    <h2 className="font-semibold text-lg">BI Dashboard</h2>
                )}
                <button
                    onClick={() => setIsCollapsed(!isCollapsed)}
                    className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
                    aria-label={isCollapsed ? "Expandir sidebar" : "Colapsar sidebar"}
                >
                    {isCollapsed ? <Menu size={20} /> : <X size={20} />}
                </button>
            </div>

            {/* Navigation items (placeholder for future) */}
            <nav className="flex-1 p-4">
                {!isCollapsed && (
                    <div className="text-sm text-slate-400">
                        Navegación disponible próximamente
                    </div>
                )}
            </nav>
        </aside>
    );
}
