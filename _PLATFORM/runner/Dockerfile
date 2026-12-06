FROM node:22-bookworm
RUN apt-get update && apt-get install -y docker.io python3 make g++ && rm -rf /var/lib/apt/lists/*
WORKDIR /app/runner
COPY package.json .
RUN npm install --omit=dev
COPY server.js .
ENV LABS_DIR=/app/labs
CMD ["node","server.js"]
