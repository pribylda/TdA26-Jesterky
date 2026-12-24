# Node.js 24 LTS obsahuje vestavěný modul node:sqlite bez nutnosti experimentálních flagů
FROM node:24-slim

WORKDIR /app

# Nejprve závislosti pro využití Docker cache
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Zdrojový kód aplikace
COPY . .

# Zajištění zapisovatelné složky pro nahrané soubory pod uživatelem node
RUN mkdir -p uploads/favicons uploads/covers uploads/avatars \
  && chown -R node:node /app

ENV NODE_ENV=production
ENV PORT=3000

USER node
EXPOSE 3000

CMD ["node", "server.js"]
