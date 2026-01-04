# Dismissible API with New Relic APM

This Docker image extends the official [Dismissible API Docker image](https://github.com/DismissibleIo/dismissible-api/blob/main/docs/DOCKER.md) with optional New Relic Application Performance Monitoring (APM) support.

## Features

- All features from the base `dismissibleio/dismissible-api:latest` image
- Optional New Relic APM integration (enabled when `NEW_RELIC_LICENSE_KEY` is provided)
- Automatic database migrations support via `DISMISSIBLE_STORAGE_RUN_SETUP`

## Building the Image

```bash
docker build -t dismissible-api-newrelic .
```

## Running Locally

### Without New Relic

When no New Relic license key is provided, the container runs exactly like the base image:

```bash
# In-Memory Storage (for development/testing)
docker run --rm -p 3001:3001 \
  -e DISMISSIBLE_STORAGE_TYPE=memory \
  dismissible-api-newrelic

# PostgreSQL Storage
docker run --rm -p 3001:3001 \
  -e DISMISSIBLE_STORAGE_TYPE=memory \
  -e NEW_RELIC_LICENSE_KEY="3decab898adfc5c78fdbacfd7f1e78e7FFFFNRAL" \
  -e NEW_RELIC_APP_NAME="dismissible-api-local" \
  dismissible-api-newrelic
```

### With New Relic APM

Provide your New Relic credentials to enable APM:

```bash
docker run -p 3001:3001 \
  -e DISMISSIBLE_STORAGE_TYPE=postgres \
  -e DISMISSIBLE_STORAGE_POSTGRES_CONNECTION_STRING="postgresql://postgres:postgres@host.docker.internal:5432/dismissible" \
  -e DISMISSIBLE_STORAGE_RUN_SETUP=true \
  -e NEW_RELIC_LICENSE_KEY="your-license-key" \
  -e NEW_RELIC_APP_NAME="dismissible-api-local" \
  dismissible-api-newrelic
```

## Environment Variables

### Storage Configuration

These are inherited from the base Dismissible API image. See the [full documentation](https://github.com/DismissibleIo/dismissible-api/blob/main/docs/DOCKER.md) for all options.

| Variable                                         | Description                                       | Default    |
| ------------------------------------------------ | ------------------------------------------------- | ---------- |
| `DISMISSIBLE_STORAGE_TYPE`                       | Storage backend: `postgres`, `dynamodb`, `memory` | `postgres` |
| `DISMISSIBLE_STORAGE_RUN_SETUP`                  | Run database migrations on startup                | `false`    |
| `DISMISSIBLE_STORAGE_POSTGRES_CONNECTION_STRING` | PostgreSQL connection string                      | -          |

### New Relic Configuration

| Variable                                           | Description                                                  | Default  |
| -------------------------------------------------- | ------------------------------------------------------------ | -------- |
| `NEW_RELIC_LICENSE_KEY`                            | Your New Relic license key. When set, enables New Relic APM. | Required |
| `NEW_RELIC_APP_NAME`                               | Application name displayed in New Relic dashboard            | Required |
| `NEW_RELIC_LOG_LEVEL`                              | Log level: `info`, `debug`, `trace`, `warn`, `error`         | `info`   |
| `NEW_RELIC_DISTRIBUTED_TRACING_ENABLED`            | Enable distributed tracing                                   | `true`   |
| `NEW_RELIC_SPAN_EVENTS_ENABLED`                    | Enable span events for traces                                | `true`   |
| `NEW_RELIC_TRANSACTION_TRACER_ENABLED`             | Enable transaction tracing                                   | `true`   |
| `NEW_RELIC_ERROR_COLLECTOR_ENABLED`                | Enable error collection                                      | `true`   |
| `NEW_RELIC_APPLICATION_LOGGING_ENABLED`            | Enable application logging features                          | `true`   |
| `NEW_RELIC_APPLICATION_LOGGING_FORWARDING_ENABLED` | Forward application logs to New Relic                        | `true`   |
| `NEW_RELIC_APPLICATION_LOGGING_METRICS_ENABLED`    | Enable logging metrics                                       | `true`   |

## Docker Compose Examples

### Development Setup (In-Memory, No New Relic)

```yaml
services:
  api:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - '3001:3001'
    environment:
      DISMISSIBLE_STORAGE_TYPE: memory
```

### PostgreSQL with New Relic

```yaml
services:
  api:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - '3001:3001'
    environment:
      DISMISSIBLE_STORAGE_TYPE: postgres
      DISMISSIBLE_STORAGE_POSTGRES_CONNECTION_STRING: postgresql://postgres:postgres@postgres:5432/dismissible
      DISMISSIBLE_STORAGE_RUN_SETUP: 'true'
      NEW_RELIC_LICENSE_KEY: ${NEW_RELIC_LICENSE_KEY}
      NEW_RELIC_APP_NAME: dismissible-api
      NEW_RELIC_DISTRIBUTED_TRACING_ENABLED: 'true'
    depends_on:
      - postgres

  postgres:
    image: postgres:15
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: dismissible
    volumes:
      - postgres_data:/var/lib/postgresql/data

volumes:
  postgres_data:
```

Run with:

```bash
NEW_RELIC_LICENSE_KEY=your-key docker-compose up -d
```

### DynamoDB with New Relic

```yaml
services:
  api:
    build:
      context: .
      dockerfile: Dockerfile
    ports:
      - '3001:3001'
    environment:
      DISMISSIBLE_STORAGE_TYPE: dynamodb
      DISMISSIBLE_STORAGE_DYNAMODB_TABLE_NAME: dismissible-items
      DISMISSIBLE_STORAGE_DYNAMODB_REGION: us-east-1
      DISMISSIBLE_STORAGE_DYNAMODB_ENDPOINT: http://dynamodb:4566
      DISMISSIBLE_STORAGE_DYNAMODB_ACCESS_KEY: test
      DISMISSIBLE_STORAGE_DYNAMODB_SECRET_KEY: test
      NEW_RELIC_LICENSE_KEY: ${NEW_RELIC_LICENSE_KEY}
      NEW_RELIC_APP_NAME: dismissible-api
    depends_on:
      - dynamodb

  dynamodb:
    image: localstack/localstack:latest
    environment:
      SERVICES: dynamodb
      AWS_DEFAULT_REGION: us-east-1
    ports:
      - '4566:4566'
```

## API Endpoints

The API endpoints are the same as the base image:

| Endpoint                          | Method   | Description                          |
| --------------------------------- | -------- | ------------------------------------ |
| `/v1/users/:userId/items/:itemId` | `GET`    | Get or create a dismissible item     |
| `/v1/users/:userId/items/:itemId` | `DELETE` | Dismiss an item (marks as dismissed) |
| `/v1/users/:userId/items/:itemId` | `POST`   | Restore a previously dismissed item  |

Full API documentation: [https://dismissible.io/docs/api](https://dismissible.io/docs/api)

## Additional Resources

- [Dismissible Website](https://dismissible.io)
- [Dismissible Documentation](https://dismissible.io/docs)
- [Base Docker Image Documentation](https://github.com/DismissibleIo/dismissible-api/blob/main/docs/DOCKER.md)
- [New Relic Node.js Agent Documentation](https://docs.newrelic.com/docs/apm/agents/nodejs-agent/getting-started/introduction-new-relic-nodejs/)
