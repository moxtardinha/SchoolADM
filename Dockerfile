FROM node:26-alpine

WORKDIR /app

COPY package*.json ./

RUN npm ci --only=production

COPY /build ./build

EXPOSE 5000

CMD [ "npm", "start" ]