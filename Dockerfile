FROM node:22-bookworm-slim
WORKDIR /app
COPY package*.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN npm run typecheck && npm run docs:check && npm test && npm run test:security && npm run build && mkdir -p .local-data && chown -R node:node .local-data
ENV NODE_ENV=production PORT=4036
USER node
EXPOSE 4036
CMD ["sh","-c","npm run seed && npm start"]
