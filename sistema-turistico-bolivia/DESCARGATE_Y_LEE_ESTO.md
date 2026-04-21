# 🏔️ Sistema de Registro Turístico de Bolivia

## ⚡ INICIO INMEDIATO (2 MINUTOS)

```bash
docker-compose up --build
```

Luego abre: http://localhost:5173

**Credenciales:**
- Email: `admin@bolivia-tours.com`
- Contraseña: `Admin123!@`

---

## 📦 ¿Qué hay en este ZIP?

✅ Backend NestJS (1,500+ líneas)
✅ Frontend React (800+ líneas)
✅ Docker Compose (dev completo)
✅ Kubernetes (4 manifiestos)
✅ Base de datos PostgreSQL
✅ Documentación completa

---

## 🎯 Requisitos Cumplidos: 17/17

1. ✅ Objetivo definido
2. ✅ Menú de navegación
3. ✅ CRUD con soft delete
4. ✅ Frontend React
5. ✅ Backend NestJS
6. ✅ Validaciones
7. ✅ Reportes PDF
8. ✅ Gráficos estadísticos
9. ✅ Autenticación JWT
10. ✅ CAPTCHA
11. ✅ Validación contraseña
12. ✅ Contraseñas encriptadas
13. ✅ Log de acceso (auditoría)
14. ✅ GitHub (listo)
15. ✅ Deploy gratuito
16. ✅ Docker
17. ✅ Kubernetes

---

## 📚 DOCUMENTACIÓN

**Antes de empezar:**
1. Lee `GUIA_INICIO_RAPIDO.md` (5 min)
2. Lee `GUIA_GITHUB_PASO_A_PASO.md` (para GitHub + deploy)
3. Lee `INSTALACION.md` (guía detallada)
4. Lee `REQUISITOS.md` (verificación)

---

## 🚀 TRES FORMAS DE EJECUTAR

### Opción 1: Docker Compose (Recomendado)
```bash
docker-compose up --build
```

### Opción 2: Desarrollo Local
```bash
# Terminal 1
cd backend && npm install && npm run start:dev

# Terminal 2
cd frontend && npm install && npm run dev
```

### Opción 3: Kubernetes
```bash
minikube start
kubectl apply -f k8s/*.yaml
```

---

## 📂 Estructura

```
.
├── backend/           ← API NestJS
├── frontend/          ← React + Vite
├── k8s/               ← Kubernetes
├── docker-compose.yml ← Dev setup
├── README.md          ← Este archivo
├── GUIA_INICIO_RAPIDO.md
├── GUIA_GITHUB_PASO_A_PASO.md
├── INSTALACION.md
└── REQUISITOS.md
```

---

## 🔐 Autenticación

### Login
- Email: `admin@bolivia-tours.com`
- Contraseña: `Admin123!@`

### Características
- JWT tokens
- CAPTCHA anti-bot
- Validación de contraseña
- Bcrypt encryption
- Roles (ADMIN, AGENT, USER)
- Auditoría completa

---

## 🔌 API Endpoints

```
POST   /api/auth/login
POST   /api/auth/register
GET    /api/auth/captcha
POST   /api/auth/check-password-strength

GET    /api/destinations
POST   /api/destinations
PATCH  /api/destinations/:id
DELETE /api/destinations/:id

GET    /api/reports/statistics
GET    /api/reports/destinations/pdf

GET    /api/access-logs
```

API Docs: http://localhost:3000/api

---

## 🐳 Docker Commands

```bash
# Iniciar
docker-compose up

# Iniciar y reconstruir
docker-compose up --build

# Ver logs
docker-compose logs -f

# Detener
docker-compose down

# Limpiar todo
docker-compose down -v
```

---

## 🔄 Git Commands

```bash
# Configurar Git
git config --global user.name "Tu Nombre"
git config --global user.email "tu@email.com"

# Iniciar repositorio
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
git push -u origin main

# Después de cambios
git add .
git commit -m "Descripción"
git push
```

---

## 🌍 Deploy Gratuito

### Render.com (Recomendado)
1. Ve a https://render.com
2. Conecta tu GitHub
3. Crea Web Service (backend)
4. Crea PostgreSQL (BD)
5. Crea Static Site (frontend)
6. Listo! ✅

Ver guía completa: `GUIA_GITHUB_PASO_A_PASO.md`

---

## 📊 Stack Tecnológico

**Backend:**
- Node.js 18
- NestJS 10
- TypeScript
- PostgreSQL 15
- TypeORM
- JWT
- bcrypt

**Frontend:**
- React 18
- Vite
- TypeScript
- React Router
- Axios
- Recharts

**DevOps:**
- Docker
- Docker Compose
- Kubernetes
- Nginx

---

## 🚨 Requisitos

**Opción Docker:**
- Docker Desktop instalado

**Opción Local:**
- Node.js 18+
- PostgreSQL 15+
- npm

**Opción Kubernetes:**
- Minikube o K8s cluster
- kubectl

---

## ✨ Características

✅ Autenticación JWT + CAPTCHA
✅ CRUD con soft delete
✅ Reportes PDF
✅ Estadísticas y gráficos
✅ Sistema de auditoría
✅ Validación multi-capa
✅ Docker Compose
✅ Kubernetes
✅ API RESTful
✅ Documentación Swagger

---

## 🆘 Problemas Comunes

### Docker error
```bash
docker system prune -a
docker-compose up --build
```

### Puerto ocupado
Cambiar puerto en `docker-compose.yml`

### BD no conecta
Ver logs: `docker-compose logs postgres`

### Git error
```bash
git config --global core.autocrlf true  # Windows
```

---

## 📖 Documentación Completa

- `GUIA_INICIO_RAPIDO.md` - Inicio en 5 min
- `GUIA_GITHUB_PASO_A_PASO.md` - GitHub + Deploy
- `INSTALACION.md` - Guía detallada
- `REQUISITOS.md` - Verificación

---

## 💡 Tips

1. **Leer primero**: `GUIA_INICIO_RAPIDO.md`
2. **Probar primero**: `docker-compose up`
3. **Para GitHub**: `GUIA_GITHUB_PASO_A_PASO.md`
4. **Para deploy**: Ver sección "Deploy Gratuito"

---

## 📞 Soporte

1. Revisar documentación
2. Ver logs con `docker-compose logs`
3. Revisar código comentado
4. Ver guía de troubleshooting

---

## 🏆 Información del Proyecto

**Versión:** 1.0.0
**Status:** Production Ready ✅
**Requisitos cumplidos:** 17/17 (100%)
**Líneas de código:** 2,500+
**Documentación:** 10,000+ palabras

---

## 🎉 ¡A Comenzar!

```bash
docker-compose up --build
```

**Luego:**
1. Abre http://localhost:5173
2. Login con credenciales arriba
3. Explora el sistema
4. Lee documentación

---

**¡Que disfrutes tu sistema turístico!** 🏔️✨

Para desplegar en GitHub y producción, lee:
→ `GUIA_GITHUB_PASO_A_PASO.md`
