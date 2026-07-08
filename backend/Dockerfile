FROM node:20-slim

RUN apt-get update -y && apt-get install -y openssl && rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm install

COPY . .
RUN npx prisma generate
RUN npm run build

EXPOSE 4000

# Apply pending migrations then start the compiled server. Safe to run on
# every container start since `migrate deploy` is idempotent.
CMD ["sh", "-c", "npx prisma migrate deploy && npm run start"]
