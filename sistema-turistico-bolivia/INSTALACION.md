# 🏔️ Guía de Instalación - Sistema de Registro Turístico de Bolivia

## 📋 Requisitos Previos

- Docker y Docker Compose (para método Docker)
- Node.js 18+ y npm (para desarrollo local)
- PostgreSQL 15+ (para desarrollo local)
- kubectl (para Kubernetes)

## 🚀 Opción 1: Ejecución con Docker Compose (Recomendado)

### Pasos

1. **Clonar el repositorio**
```bash
git clone <tu-url-github>
cd sistema-turistico-bolivia
```

2. **Crear archivo .env**
```bash
cp .env.example .env
```

3. **Construir e iniciar los contenedores**
```bash
docker-compose up --build
```

4. **Acceder a la aplicación**
- Frontend: http://localhost:5173
- API: http://localhost:3000/api
- Swagger API Docs: http://localhost:3000/api

### Credenciales de Prueba
- Email: admin@bolivia-tours.com
- Contraseña: Admin123!@

---

## 🚀 Opción 2: Ejecución Local

### Backend

1. **Instalar dependencias**
```bash
cd backend
npm install
```

2. **Configurar variables de entorno**
```bash
cp .env.example .env
```

3. **Iniciar el servidor**
```bash
npm run start:dev
```

El backend estará disponible en: http://localhost:3000

### Frontend

1. **Instalar dependencias**
```bash
cd frontend
npm install
```

2. **Crear archivo .env**
```bash
echo 'VITE_API_BASE_URL=http://localhost:3000/api' > .env.local
```

3. **Iniciar servidor de desarrollo**
```bash
npm run dev
```

El frontend estará disponible en: http://localhost:5173

---

## ☸️ Opción 3: Despliegue con Kubernetes

### Requisitos
- Cluster Kubernetes en ejecución (minikube, kind, o cloud)
- kubectl configurado

### Pasos

1. **Construir imágenes Docker**
```bash
docker build -t bolivia-tourism-backend:latest ./backend
docker build -t bolivia-tourism-frontend:latest ./frontend
```

2. **Aplicar manifiestos Kubernetes**
```bash
kubectl apply -f k8s/postgres.yaml
kubectl apply -f k8s/backend.yaml
kubectl apply -f k8s/frontend.yaml
kubectl apply -f k8s/ingress.yaml
```

3. **Verificar estado**
```bash
kubectl get pods
kubectl get services
```

4. **Obtener URLs de acceso**
```bash
kubectl get svc frontend-service backend-service
```

---

## 📁 Estructura del Proyecto

```
sistema-turistico-bolivia/
├── backend/                    # API NestJS
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/          # Autenticación con JWT y CAPTCHA
│   │   │   ├── users/         # Gestión de usuarios
│   │   │   ├── destinations/  # CRUD de destinos (soft delete)
│   │   │   ├── providers/     # Proveedores de servicios
│   │   │   ├── bookings/      # Reservas
│   │   │   ├── reports/       # Reportes en PDF
│   │   │   └── access-logs/   # Auditoría de acceso
│   │   └── main.ts
│   ├── Dockerfile
│   └── package.json
│
├── frontend/                   # Aplicación React + Vite
│   ├── src/
│   │   ├── components/        # Componentes reutilizables
│   │   ├── pages/             # Páginas principales
│   │   ├── services/          # Servicios API
│   │   └── App.tsx
│   ├── Dockerfile
│   └── package.json
│
├── k8s/                        # Configuración Kubernetes
│   ├── postgres.yaml
│   ├── backend.yaml
│   ├── frontend.yaml
│   └── ingress.yaml
│
├── docker-compose.yml          # Orquestación de contenedores
└── README.md
```

---

## 🔐 Características de Seguridad

### Autenticación
- Login con JWT (JSON Web Tokens)
- CAPTCHA anti-bot
- Validación de fortaleza de contraseña
- Contraseñas encriptadas con bcrypt
- Control de permisos por rol

### Auditoría
- Log de acceso (usuario, IP, navegador, evento)
- Registro de ingreso y salida
- Trazabilidad de operaciones

### Base de Datos
- Soft delete (eliminación lógica)
- Relaciones con integridad referencial
- Encriptación de datos sensibles

---

## 📊 Endpoints Principales

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/register` - Registrar usuario
- `GET /api/auth/captcha` - Obtener CAPTCHA
- `POST /api/auth/check-password-strength` - Validar contraseña

### Destinos
- `GET /api/destinations` - Listar destinos
- `GET /api/destinations/:id` - Obtener destino
- `POST /api/destinations` - Crear destino (requiere auth)
- `PATCH /api/destinations/:id` - Actualizar destino
- `DELETE /api/destinations/:id` - Eliminar destino (soft delete)
- `PATCH /api/destinations/:id/restore` - Restaurar destino

### Reportes
- `GET /api/reports/destinations/pdf` - Reporte PDF de destinos
- `GET /api/reports/bookings/pdf` - Reporte PDF de reservas
- `GET /api/reports/statistics` - Estadísticas

### Access Logs
- `POST /api/access-logs/log-event` - Registrar evento
- `GET /api/access-logs` - Listar logs
- `GET /api/access-logs/user/:userId` - Logs del usuario
- `GET /api/access-logs/statistics` - Estadísticas de acceso

---

## 🧪 Pruebas

### Con Docker Compose
```bash
docker-compose up
# Accede a http://localhost:5173
```

### Credenciales de Prueba
- Email: admin@bolivia-tours.com
- Contraseña: Admin123!@

---

## 📚 Documentación API

Una vez que el servidor está corriendo, accede a:
- Swagger UI: http://localhost:3000/api
- OpenAPI JSON: http://localhost:3000/api-json

---

## 🐛 Solución de Problemas

### El frontend no conecta con el backend
```bash
# Verificar que el backend está corriendo
curl http://localhost:3000/api

# Revisar la variable de entorno VITE_API_BASE_URL
```

### Error de conexión a PostgreSQL
```bash
# Verificar que PostgreSQL está corriendo
docker ps | grep postgres

# Revisar logs
docker logs <container-id>
```

### Permisos de Kubernetes
```bash
# Asegurar que el usuario tiene permisos en el namespace
kubectl auth can-i create deployments --namespace default
```

---

## 📝 Notas Importantes

1. **Seguridad en Producción**: Cambiar JWT_SECRET y contraseñas
2. **CORS**: Configurar FRONTEND_URL correctamente
3. **Base de Datos**: En producción, usar gestor de secretos
4. **Backups**: Realizar backups regulares de PostgreSQL

---

## 📞 Soporte

Para reportar problemas o sugerencias, crear un issue en el repositorio de GitHub.

---

## 📄 Licencia

Este proyecto es académico y está disponible bajo licencia MIT.

**Desarrollado con ❤️ para el aprendizaje**
