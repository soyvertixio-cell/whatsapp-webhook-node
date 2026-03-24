FROM node:20-alpine

WORKDIR /app

# Archivos de dependencias
COPY package*.json ./

# Instalación de dependencias (solo producción)
RUN npm ci --only=production

# Copiar el código fuente
COPY . .

# Usamos el puerto que Cloud Run nos asigne
ENV PORT=8080

EXPOSE 8080

# Comando para iniciar la aplicación
CMD ["npm", "start"]
