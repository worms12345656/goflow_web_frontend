# Use Node.js to serve the Vite app directly
FROM node:20 AS build

# Set the working directory
WORKDIR /usr/src/app

# Copy package.json and lock file
COPY package*.json .

# Install dependencies
RUN npm install --frozen-lockfile

# Copy the rest of the application source code
COPY . .

# Build the application
RUN npm run build

# Expose port 3000 for the Vite app
EXPOSE 4173

# Start the Vite preview server in production mode
# CMD ["npm", "run", "preview"]
CMD ["npm", "run", "preview", "--", "--host"]
