# Use Node.js as the base image.
FROM node:20-alpine

# Set the working directory inside the container.
WORKDIR /app

# Copy package files into the container.
COPY package*.json ./

# Install required dependencies.
RUN npm install

# Copy the backend source code.
COPY server.js ./

# Document that the application uses port 3000.
EXPOSE 3000

# Start the backend application.
CMD ["node", "server.js"]