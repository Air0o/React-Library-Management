# Use a Node.js image to run the frontend.
FROM python:3.12.16-slim

# Set the working directory inside the container.
WORKDIR /server

# Install dependencies first so Docker can cache this layer.
COPY requirements.txt .
RUN pip install -r requirements.txt

# Copy the frontend source into the container
# Any changes will make docker rebuild from here
COPY . .

# Document the port used by the Vite development server.
EXPOSE 8090

# Listen on all container interfaces so Docker can forward the port.
CMD ["python", "-m", "uvicorn", "main:app", "--app-dir", "/server/cmd/api", "--host", "0.0.0.0", "--port", "8090"]