"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import { Responsive } from "react-grid-layout";
import type { Layout } from "react-grid-layout";
import { useDashboardStore } from "@/store/useDashboardStore";
import DashboardWidget from "@/components/widgets/DashboardWidget";

export default function GridCanvas() {
    const widgets = useDashboardStore((state) => state.widgets);
    const updateLayout = useDashboardStore((state) => state.updateLayout);
    const [width, setWidth] = useState(1200);
    const containerRef = useRef<HTMLDivElement>(null);

    // Handle container width changes
    useEffect(() => {
        if (!containerRef.current) return;

        const updateWidth = () => {
            if (containerRef.current) {
                setWidth(containerRef.current.offsetWidth);
            }
        };

        // Initial width
        updateWidth();

        // Watch for resize
        const resizeObserver = new ResizeObserver(updateWidth);
        resizeObserver.observe(containerRef.current);

        return () => {
            resizeObserver.disconnect();
        };
    }, []);

    // Convert widgets to layouts for react-grid-layout
    const layouts = useMemo(() => {
        const layout = widgets.map((widget) => widget.layout);
        return {
            lg: layout,
            md: layout,
            sm: layout,
            xs: layout,
            xxs: layout,
        };
    }, [widgets]);

    const handleLayoutChange = (currentLayout: Layout[]) => {
        updateLayout(
            currentLayout.map((item) => ({
                i: item.i,
                x: item.x,
                y: item.y,
                w: item.w,
                h: item.h,
            }))
        );
    };

    return (
        <div ref={containerRef} className="p-6 h-full">
            <Responsive
                className="layout"
                layouts={layouts}
                breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
                cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
                rowHeight={100}
                width={width}
                onLayoutChange={handleLayoutChange}
                isDraggable={true}
                isResizable={true}
                compactType="vertical"
                preventCollision={false}
            >
                {widgets.map((widget) => (
                    <div key={widget.id} className="grid-item">
                        <DashboardWidget
                            id={widget.id}
                            title={widget.title}
                            type={widget.chartType}
                        />
                    </div>
                ))}
            </Responsive>
        </div>
    );
}
