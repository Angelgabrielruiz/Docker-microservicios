# --- Etapa 1: Compilación (Build) ---
FROM node:20 AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build -- --configuration production

# --- Etapa 2: Servidor (Serve) ---
FROM node:20-slim
WORKDIR /app

# CAMBIO: Instalamos 'serve' en lugar de 'http-server'
RUN npm install -g serve

# Copia los archivos desde la etapa 'builder'
COPY --from=builder /app/dist/frontend-Angel_Ruiz/browser .

EXPOSE 3000

# CAMBIO: Usamos 'serve' para iniciar.
# -s : Indica modo SPA (Single Page App)
# .  : Sirve el directorio actual (/app)
# -l 3000 : Escucha en el puerto 3000
ENTRYPOINT [ "serve" ]
CMD [ "-s", ".", "-l", "3000" ]