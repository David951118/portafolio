# Portafolio — David Sebastián Montes Zarama

Portafolio personal con estética futurista oscura (neon-noir). Monorepo con frontend en React + Vite y backend en Express + TypeScript.

## Stack

**Frontend** · React 18 · TypeScript · Vite · Tailwind CSS · Framer Motion · react-i18next · React Router

**Backend** · Node.js · Express 4 · TypeScript · node-cache · GitHub API proxy

## Estructura

```
portafolio/
├── frontend/   # SPA en Vite + React + Tailwind (deploy: Vercel)
└── backend/    # API Express con datos de CV y proxy GitHub (deploy: Render)
```

## Desarrollo local

```bash
# Backend (puerto 4000)
cd backend
npm install
npm run dev

# Frontend (puerto 5173) — en otra terminal
cd frontend
npm install
npm run dev
```

Crear `frontend/.env.local`:

```
VITE_API_URL=http://localhost:4000
```

Crear `backend/.env`:

```
PORT=4000
GITHUB_USER=David951118
FRONTEND_ORIGIN=http://localhost:5173
```

## Despliegue

### Frontend en Vercel

1. Importar este repo en Vercel.
2. **Root Directory**: `frontend`
3. **Framework**: Vite
4. **Environment Variables**: `VITE_API_URL=https://<tu-backend>.onrender.com`

### Backend en Render

1. New Web Service apuntando a este repo.
2. **Root Directory**: `backend`
3. **Build Command**: `npm install && npm run build`
4. **Start Command**: `node dist/server.js`
5. **Environment Variables**:
   - `GITHUB_USER=David951118`
   - `FRONTEND_ORIGIN=https://<tu-app>.vercel.app`

> El free tier de Render duerme tras 15 min sin tráfico. La primera petición puede tardar ~30s en despertar el servicio.

## Agregar nuevos proyectos

Editar `backend/src/data/projects.json` y push. Render redeploya automáticamente.

## Contacto

- Email: dsmontes95@gmail.com
- LinkedIn: [david-sebastian-montes-zarama](https://www.linkedin.com/in/david-sebastian-montes-zarama-752349213)
- GitHub: [@David951118](https://github.com/David951118)
