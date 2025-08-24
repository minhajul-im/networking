FROM node:22-alpine

WORKDIR /app

COPY package.json package-lock.json ./

COPY prisma ./prisma

RUN apk add --no-cache postgresql-client

RUN npm install

RUN npx prisma generate

COPY . .

RUN npm run build

EXPOSE 8080

COPY entrypoint.sh .

RUN chmod +x entrypoint.sh

ENTRYPOINT ["./entrypoint.sh"]

CMD ["node", "dist/index.js"]