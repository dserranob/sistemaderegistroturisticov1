# 🏔️ Sistema de Registro Turístico para Bolivia

Sistema integral de gestión de destinos turísticos, proveedores de servicios y reservas en Bolivia, con características empresariales como autenticación, reportes, estadísticas y auditoría.

## 📋 Características

✅ **Autenticación y Seguridad**
- Login con email/usuario
- CAPTCHA en formulario de login
- Validación de contraseña (débil/intermedio/fuerte)
- Contraseñas encriptadas con bcrypt
- Control de permisos por rol

✅ **Gestión de Datos (CRUD)**
- Destinos turísticos (con eliminación lógica)
- Proveedores de servicios
- Reservas y bookings
- Usuarios del sistema

✅ **Reportes y Estadísticas**
- Reporte PDF de destinos
- Gráficos de estadísticas de reservas
- Análisis de visitantes por región

✅ **Auditoría**
- Log de acceso (usuario, IP, evento, navegador, fecha/hora)
- Registro de ingreso y salida
- Trazabilidad de operaciones

✅ **Tecnología**
- Frontend: React + Vite
- Backend: NestJS
- Base de datos: PostgreSQL
- Autenticación: JWT
- Deploy: Docker, Kubernetes, Render/Heroku

## 📁 Estructura del Proyecto

```
sistema-turistico-bolivia/
├── backend/                 # API NestJS
│   ├── src/
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── users/
│   │   │   ├── destinations/
│   │   │   ├── providers/
│   │   │   ├── bookings/
│   │   │   ├── reports/
│   │   │   └── access-logs/
│   │   ├── database/
│   │   └── main.ts
│   ├── Dockerfile
│   └── package.json
├── frontend/                # App React
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   ├── Dockerfile
│   └── package.json
├── k8s/                     # Configuración Kubernetes
│   ├── deployment.yaml
│   ├── service.yaml
│   └── postgres-pvc.yaml
├── docker-compose.yml
└── README.md
```

## 🚀 Inicio Rápido

### Opción 1: Con Docker Compose

```bash
docker-compose up
```

### Opción 2: Local

**Backend:**
```bash
cd backend
npm install
npm run start
```

**Frontend:**
```bash
cd frontend
npm install
npm run dev
```

## 📝 Credenciales de Prueba

- **Usuario:** admin@bolivia-tours.com
- **Contraseña:** Admin123!@

## 📞 Contacto

Proyecto académico - Sistema de Registro Turístico para Bolivia

