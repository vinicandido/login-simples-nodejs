FROM node:lts-alpine3.24

WORKDIR /app

COPY . .

RUN npm install express pg dotenv

EXPOSE 3000

CMD ["node", "server.js"]


