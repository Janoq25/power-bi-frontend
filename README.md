# BI Dashboard - Agroexportadora

Dashboard de Business Intelligence para análisis de producción agrícola, construido con Next.js 14+ y React Grid Layout.

## 🚀 Sprint 1 - Lienzo Interactivo (Canvas)

Este proyecto implementa un canvas interactivo con funcionalidad drag & drop para widgets de visualización de datos.

## 📋 Características Implementadas

- ✅ **Layout Responsivo**: Sidebar colapsable y header minimalista
- ✅ **Grid Interactivo**: Drag & drop de widgets con react-grid-layout
- ✅ **Gestión de Estado**: Zustand para manejo eficiente del estado
- ✅ **Widgets Dinámicos**: Creación, eliminación y redimensionamiento de widgets
- ✅ **Diseño Profesional**: Interfaz limpia estilo "Data Dense"

## 🛠️ Stack Tecnológico

- **Framework**: Next.js 16.1.1 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS 4
- **Grid Engine**: react-grid-layout 2.2.2
- **Estado**: zustand 5.0.9
- **Iconos**: lucide-react 0.562.0

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Abrir en navegador
# http://localhost:3000
```

## 🏗️ Estructura del Proyecto

```
power-bi-frontend/
├── app/
│   ├── layout.tsx          # Layout raíz
│   ├── page.tsx            # Página principal
│   └── globals.css         # Estilos globales
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx     # Sidebar colapsable
│   │   ├── Header.tsx      # Header con botón agregar
│   │   └── DashboardLayout.tsx
│   ├── widgets/
│   │   └── DashboardWidget.tsx
│   └── canvas/
│       └── GridCanvas.tsx  # Grid con drag & drop
├── store/
│   └── useDashboardStore.ts # Zustand store
└── package.json
```

## 🎯 Funcionalidades

### Agregar Widgets
Haz clic en el botón "Agregar Widget" en el header para crear nuevos widgets en el canvas.

### Drag & Drop
Arrastra los widgets para reorganizarlos en el canvas. El grid se ajusta automáticamente.

### Redimensionar
Usa los handles en las esquinas de los widgets para cambiar su tamaño.

### Eliminar
Haz clic en el botón X en el header de cada widget para eliminarlo.

### Sidebar Colapsable
Haz clic en el botón toggle para colapsar/expandir el sidebar y maximizar el espacio del canvas.

## 📱 Responsive Design

El dashboard se adapta a diferentes tamaños de pantalla:
- **lg** (≥1200px): 12 columnas
- **md** (≥996px): 10 columnas
- **sm** (≥768px): 6 columnas
- **xs** (≥480px): 4 columnas
- **xxs** (<480px): 2 columnas

## 🔜 Próximos Sprints

- **Sprint 2**: Integración de componentes de visualización (gráficos)
- **Sprint 3**: Conexión con datos reales (API)
- **Sprint 4**: Persistencia y configuración de dashboards
- **Sprint 5**: Funcionalidades avanzadas (exportar, compartir)

## 📝 Notas Técnicas

- El proyecto usa Next.js 16 con Turbopack para compilación rápida
- Los estilos de react-grid-layout se importan en `layout.tsx`
- Se implementó manualmente el tracking de ancho usando ResizeObserver
- Zustand proporciona gestión de estado ligera (~1KB)

## 🤝 Contribuir

Este proyecto está en desarrollo activo. Para contribuir:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es parte de un curso académico de Inteligencia de Negocios.

---

**Desarrollado con ❤️ para análisis de producción agrícola**
