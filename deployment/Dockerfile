FROM node:22-alpine

# Set working directory
WORKDIR /app

# Copy root package.json and workspace configuration
COPY package*.json ./
COPY frontend/package.json frontend/
COPY backend/package.json backend/
COPY database/package.json database/

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Generate Prisma client
RUN npm run db:generate

# Build frontend
RUN npm run build

# Expose ports (3000 for frontend, 4000 for backend)
EXPOSE 3000
EXPOSE 4000

# Start script
CMD ["npm", "run", "dev:full"]
