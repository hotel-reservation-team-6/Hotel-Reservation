FROM node:20-alpine

WORKDIR /app

COPY Back-end/package*.json ./Back-end/
RUN cd Back-end && npm install --omit=dev

COPY Back-end ./Back-end
COPY Front-end ./Front-end
COPY Database ./Database

WORKDIR /app/Back-end

EXPOSE 3001

CMD ["npm", "start"]
