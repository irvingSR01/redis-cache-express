

# 🚀 Rick and Morty API with Caching

This is a simple Express.js API that uses **Redis** as a caching layer to improve performance when fetching data from the Rick and Morty API.


> [!NOTE]
> This repository was created as a learning exercise to understand how to implement a **caching strategy** with **Redis** in a Node.js Express application.

-----

## ✨ Features

  * **Caching:** It stores the API responses in Redis to avoid making repeated requests to the external API, making subsequent calls much faster.
  * **Response Time Tracking:** It uses the `response-time` package as a middleware to measure and display the duration of each API request.
  * **Dockerized Redis:** The Redis service is containerized using Docker Compose, which makes it easy to set up and run.

-----

## 🛠️ Prerequisites

Before you start, make sure you have the following installed on your machine:

  * **Node.js:** To run the Express server.
  * **pnpm:** The package manager used in this project.
  * **Docker:** To run the Redis container.

-----

## ⚙️ How to Run

Follow these steps to get the project up and running:

### 1\. Start the Redis Container

The first thing you need to do is start the Redis service using Docker Compose. Open your terminal in the project's root directory and run:

```bash
docker-compose up -d
```

This command will download the Redis image and start the container in the background.

### 2\. Install Dependencies

Next, install the project's dependencies using **pnpm**:

```bash
pnpm install
```

### 3\. Run the Server

Finally, start the Express server with the following command:

```bash
pnpm run dev
```

The server will be running on **http://localhost:3000** and ready to handle requests.

-----

## 📝 API Endpoints

Once the server is running, you can use these endpoints to interact with the API:

  * **`GET /characters`**: Fetches a list of all characters from the Rick and Morty API. The result is cached in Redis for future requests.
  * **`GET /characters/:id`**: Fetches a single character by its `id`. This response is also cached individually.
  * **`GET /delete`**: Deletes the cached data for characters from the Redis database. This is useful for testing or refreshing the cache.

-----

