FROM node:18
WORKDIR /app
COPY server.js .
COPY package*.json ./
RUN npm install express body-parser prom-client winston
EXPOSE 3000
CMD ["node", "server.js"]
