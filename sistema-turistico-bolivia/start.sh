#!/bin/bash

# Script de inicio rápido para Sistema de Registro Turístico de Bolivia

set -e

echo "🏔️ Sistema de Registro Turístico de Bolivia"
echo "=========================================="
echo ""

# Verificar opciones
if [ "$1" == "docker" ]; then
    echo "📦 Iniciando con Docker Compose..."
    docker-compose up --build
    
elif [ "$1" == "k8s" ]; then
    echo "☸️  Aplicando manifiestos Kubernetes..."
    kubectl apply -f k8s/postgres.yaml
    kubectl apply -f k8s/backend.yaml
    kubectl apply -f k8s/frontend.yaml
    kubectl apply -f k8s/ingress.yaml
    echo "✅ Manifiestos aplicados!"
    echo "📊 Verificar status con: kubectl get pods"
    
elif [ "$1" == "dev" ]; then
    echo "🔧 Modo desarrollo (terminal dividida recomendada)"
    echo ""
    echo "1. Abriendo backend en terminal 1..."
    cd backend
    npm install 2>/dev/null || true
    npm run start:dev &
    BACKEND_PID=$!
    cd ..
    
    echo "2. Abriendo frontend en terminal 2..."
    cd frontend
    npm install 2>/dev/null || true
    npm run dev &
    FRONTEND_PID=$!
    cd ..
    
    echo ""
    echo "✅ Aplicación en desarrollo"
    echo "   Frontend: http://localhost:5173"
    echo "   Backend: http://localhost:3000"
    echo "   API Docs: http://localhost:3000/api"
    echo ""
    echo "Presiona Ctrl+C para detener..."
    
    wait
    
else
    echo "📖 Uso:"
    echo ""
    echo "  ./start.sh docker      - Inicia con Docker Compose"
    echo "  ./start.sh k8s         - Aplica manifiestos Kubernetes"
    echo "  ./start.sh dev         - Inicia en modo desarrollo"
    echo ""
    echo "Ejemplo:"
    echo "  ./start.sh docker"
fi
