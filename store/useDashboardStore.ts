"use client";

import { create } from "zustand";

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
}

interface DashboardStore {
  widgets: Widget[];
  addWidget: () => void;
  removeWidget: (id: string) => void;
  updateLayout: (newLayout: WidgetLayout[]) => void;
}

export const useDashboardStore = create<DashboardStore>((set) => ({
  widgets: [],
  
  addWidget: () => {
    set((state) => {
      const newId = `widget-${Date.now()}`;
      const newWidget: Widget = {
        id: newId,
        layout: {
          i: newId,
          x: (state.widgets.length * 2) % 12,
          y: Infinity, // Puts it at the bottom
          w: 4,
          h: 2,
        },
        title: `Visualización ${state.widgets.length + 1}`,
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
