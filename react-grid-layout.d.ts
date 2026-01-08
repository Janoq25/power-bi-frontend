declare module 'react-grid-layout' {
    import * as React from 'react';

    export interface Layout {
        i: string;
        x: number;
        y: number;
        w: number;
        h: number;
        minW?: number;
        maxW?: number;
        minH?: number;
        maxH?: number;
        static?: boolean;
        isDraggable?: boolean;
        isResizable?: boolean;
        resizeHandles?: Array<'s' | 'w' | 'e' | 'n' | 'sw' | 'nw' | 'se' | 'ne'>;
        isBounded?: boolean;
    }

    export interface Layouts {
        [key: string]: Layout[];
    }

    export interface ResponsiveProps {
        className?: string;
        style?: React.CSSProperties;
        width?: number;
        autoSize?: boolean;
        cols?: { [key: string]: number };
        breakpoints?: { [key: string]: number };
        layouts?: Layouts;
        margin?: [number, number] | { [key: string]: [number, number] };
        containerPadding?: [number, number] | { [key: string]: [number, number] };
        rowHeight?: number;
        maxRows?: number;
        isDraggable?: boolean;
        isResizable?: boolean;
        isBounded?: boolean;
        useCSSTransforms?: boolean;
        transformScale?: number;
        preventCollision?: boolean;
        isDroppable?: boolean;
        resizeHandles?: Array<'s' | 'w' | 'e' | 'n' | 'sw' | 'nw' | 'se' | 'ne'>;
        compactType?: 'vertical' | 'horizontal' | null;
        onLayoutChange?: (layout: Layout[], layouts: Layouts) => void;
        onBreakpointChange?: (newBreakpoint: string, newCols: number) => void;
        onDragStart?: (layout: Layout[], oldItem: Layout, newItem: Layout, placeholder: Layout, event: MouseEvent, element: HTMLElement) => void;
        onDrag?: (layout: Layout[], oldItem: Layout, newItem: Layout, placeholder: Layout, event: MouseEvent, element: HTMLElement) => void;
        onDragStop?: (layout: Layout[], oldItem: Layout, newItem: Layout, placeholder: Layout, event: MouseEvent, element: HTMLElement) => void;
        onResizeStart?: (layout: Layout[], oldItem: Layout, newItem: Layout, placeholder: Layout, event: MouseEvent, element: HTMLElement) => void;
        onResize?: (layout: Layout[], oldItem: Layout, newItem: Layout, placeholder: Layout, event: MouseEvent, element: HTMLElement) => void;
        onResizeStop?: (layout: Layout[], oldItem: Layout, newItem: Layout, placeholder: Layout, event: MouseEvent, element: HTMLElement) => void;
        onDrop?: (layout: Layout[], item: Layout, event: Event) => void;
        children?: React.ReactNode;
    }

    export class Responsive extends React.Component<ResponsiveProps> { }

    export interface GridLayoutProps {
        className?: string;
        style?: React.CSSProperties;
        width?: number;
        autoSize?: boolean;
        cols?: number;
        layout?: Layout[];
        margin?: [number, number];
        containerPadding?: [number, number];
        rowHeight?: number;
        maxRows?: number;
        isDraggable?: boolean;
        isResizable?: boolean;
        isBounded?: boolean;
        useCSSTransforms?: boolean;
        transformScale?: number;
        preventCollision?: boolean;
        isDroppable?: boolean;
        resizeHandles?: Array<'s' | 'w' | 'e' | 'n' | 'sw' | 'nw' | 'se' | 'ne'>;
        compactType?: 'vertical' | 'horizontal' | null;
        onLayoutChange?: (layout: Layout[]) => void;
        onDragStart?: (layout: Layout[], oldItem: Layout, newItem: Layout, placeholder: Layout, event: MouseEvent, element: HTMLElement) => void;
        onDrag?: (layout: Layout[], oldItem: Layout, newItem: Layout, placeholder: Layout, event: MouseEvent, element: HTMLElement) => void;
        onDragStop?: (layout: Layout[], oldItem: Layout, newItem: Layout, placeholder: Layout, event: MouseEvent, element: HTMLElement) => void;
        onResizeStart?: (layout: Layout[], oldItem: Layout, newItem: Layout, placeholder: Layout, event: MouseEvent, element: HTMLElement) => void;
        onResize?: (layout: Layout[], oldItem: Layout, newItem: Layout, placeholder: Layout, event: MouseEvent, element: HTMLElement) => void;
        onResizeStop?: (layout: Layout[], oldItem: Layout, newItem: Layout, placeholder: Layout, event: MouseEvent, element: HTMLElement) => void;
        onDrop?: (layout: Layout[], item: Layout, event: Event) => void;
        children?: React.ReactNode;
    }

    export default class ReactGridLayout extends React.Component<GridLayoutProps> { }

    export function WidthProvider<P>(component: React.ComponentType<P>): React.ComponentType<P>;
}
