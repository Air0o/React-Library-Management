# Use a Node.js image to run the frontend.
FROM node:22-alpine

# Set the working directory inside the container.
WORKDIR /app

# Install dependencies first so Docker can cache this layer.
COPY package*.json ./
RUN npm install

# Copy the frontend source into the container
# Any changes will make docker rebuild from here
COPY . .

# Document the port used by the Vite development server.
EXPOSE 5173

# Listen on all container interfaces so Docker can forward the port.
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]