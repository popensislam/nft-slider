FROM node:20.19-alpine

WORKDIR /app

# сначала зависимости (кеш слоёв)
COPY package*.json ./
RUN npm ci

# потом код
COPY . .

# Vite dev по умолчанию 5173
EXPOSE 5173

# важно: host 0.0.0.0 чтобы было доступно снаружи контейнера
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]
