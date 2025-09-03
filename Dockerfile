FROM node:18-alpine

WORKDIR /app

# Package files kopyala
COPY package*.json ./

# Tüm dependencies yükle
RUN npm ci

# Source code kopyala
COPY . .

# Build the app
RUN npm run build

# Production için sadece gereksiz cache'leri temizle, TypeScript'i koru
RUN npm cache clean --force

# Port expose et
EXPOSE 3000

# Start the app
CMD ["npm", "start"]