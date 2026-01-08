"use client";

import { create } from "zustand";
import type { WidgetType } from "@/types/analytics";

export interface WidgetLayout {
    i: string;
    x: number;
    y: number;
    w: number;
    h: number;
}

export interface Widget {
    id: string;
    layout: WidgetLayout;
    title: string;
    chartType: WidgetType;
}

interface DashboardStore {
    widgets: Widget[];
    addWidget: () => void;
    removeWidget: (id: string) => void;
    updateLayout: (newLayout: WidgetLayout[]) => void;
}

// Tipos de gráficos disponibles (ciclo)
const CHART_TYPES: WidgetType[] = [
    'kpi-financial',
    'kpi-volume',
    'trend-mixed',
    'market-share',
    'variety-ranking'
];

// Títulos según tipo de gráfico
const getTitleForChartType = (type: WidgetType): string => {
    const titles: Record<WidgetType, string> = {
        'kpi-financial': 'FOB Total',
        'kpi-volume': 'Volumen Total',
        'trend-mixed': 'Tendencia de Exportaciones',
        'market-share': 'Participación por Mercado',
        'variety-ranking': 'Top Variedades'
    };
    return titles[type];
};

export const useDashboardStore = create<DashboardStore>((set) => ({
    widgets: [],

    addWidget: () => {
        set((state) => {
            const newId = `widget-${Date.now()}`;
            const chartType = CHART_TYPES[state.widgets.length % CHART_TYPES.length];

            const newWidget: Widget = {
                id: newId,
                layout: {
                    i: newId,
                    x: (state.widgets.length * 2) % 12,
                    y: Infinity, // Puts it at the bottom
                    w: 4,
                    h: 2,
                },
                title: getTitleForChartType(chartType),
                chartType,
            };
            return { widgets: [...state.widgets, newWidget] };
        });
    },

    removeWidget: (id: string) => {
        set((state) => ({
            widgets: state.widgets.filter((widget) => widget.id !== id),
        }));
    },

    updateLayout: (newLayout: WidgetLayout[]) => {
        set((state) => ({
            widgets: state.widgets.map((widget) => {
                const layoutItem = newLayout.find((l) => l.i === widget.id);
                if (layoutItem) {
                    return { ...widget, layout: layoutItem };
                }
                return widget;
            }),
        }));
    },
}));
