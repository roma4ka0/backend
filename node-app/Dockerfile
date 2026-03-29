FROM node:18-alpine
WORKDIR /app
# Встановлюємо express примусово, навіть без package.json
RUN npm install express
COPY . .
CMD ["node", "index.js"]