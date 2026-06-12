# Quipu · Plataforma WhatsApp Bots Multitenant

Proyecto de tesis: arquitectura cloud multitenant con chatbot de WhatsApp e
integración CI/CD para la atención al cliente en empresas de Nuevo Chimbote.

## Estructura

```
.
├── frontend/   # SPA en Vite + React + TypeScript + Tailwind v4
└── backend/    # API en NestJS (pendiente)
```

## Stack

- **Frontend:** Vite, React 18, TypeScript, Tailwind CSS v4, React Router,
  Lucide icons, Sonner, React Hook Form + Zod.
- **Backend:** Node.js + NestJS + TypeScript (pendiente).
- **WhatsApp:** Baileys (integración directa por WebSocket).
- **IA:** Google Gemini API con enfoque RAG.
- **BD:** PostgreSQL en Cloud SQL con Row-Level Security (multitenant).
- **Cloud:** Google Cloud Platform — GKE Autopilot para sesiones persistentes.
- **CI/CD:** GitHub Actions + Cloud Build + Artifact Registry.

## Roles del sistema

- **Superadmin:** crea empresas (tenants), genera sesiones de WhatsApp.
- **Admin:** configura el bot de su empresa, gestiona usuarios y campañas.
- **Trabajador:** opera el bot, atiende escalamientos, edita flujos en borrador.

## Frontend — arrancar en local

```bash
cd frontend
npm install
npm run dev
```

Abrir <http://localhost:5173>.
