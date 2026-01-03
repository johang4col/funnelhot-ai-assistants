# Funnelhot - Gestión de Asistentes IA

Prueba técnica para Funnelhot. Módulo para crear, editar, eliminar y entrenar asistentes de IA.

## Cómo correr el proyecto

```bash
npm install
npm run dev
```

Abrir http://localhost:3000

## Qué implementé

- Listado de asistentes con tarjetas
- Modal de creación/edición en 2 pasos con validaciones
- Página de entrenamiento con chat simulado (respuestas con delay)
- Persistencia en localStorage
- Diseño responsive

## Decisiones técnicas

- **Zustand** para estado global porque es más limpio que Context y tiene persistencia built-in
- **Zod v3** porque la v4 tiene bugs con react-hook-form todavía
- **shadcn/ui** para los componentes de UI
- **Ruta /assistant/[id]** en vez de /[id] para no tener conflictos con otras rutas a futuro

## Estructura

```
src/
├── app/                 # Páginas (home y entrenamiento)
├── components/          # UI components
├── stores/              # Zustand stores
├── schemas/             # Validaciones Zod
├── types/               # TypeScript types
└── lib/                 # Utilidades
```

## Stack

Next.js 16, React 19, TypeScript, Zustand 5, Zod 3, React Hook Form, shadcn/ui, Tailwind CSS

## Tiempo

Aproximadamente 10-14 horas, incluyendo investigación de arquitectura y debugging de compatibilidad entre librerías.
