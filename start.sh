#!/bin/bash

echo "启动内容创作小助手..."

cd backend && npm run dev &
BACKEND_PID=$!

echo "后端服务已启动 (PID: $BACKEND_PID)"

sleep 3

cd ../frontend && npm run dev &
FRONTEND_PID=$!

echo "前端服务已启动 (PID: $FRONTEND_PID)"
echo ""
echo "================================"
echo "后端服务: http://localhost:3001"
echo "前端服务: http://localhost:5173"
echo "================================"
echo ""
echo "按 Ctrl+C 停止所有服务"

trap "kill $BACKEND_PID $FRONTEND_PID" EXIT

wait
