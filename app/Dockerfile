FROM node:24-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . . 



FROM node:24-alpine
COPY --from=base /app .
USER node
EXPOSE 3000
CMD ["npm", "start"]


