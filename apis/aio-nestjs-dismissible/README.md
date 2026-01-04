# All-in-One NestJS Dismissible API

This is a pre-configured, production-ready implementation of the [Dismissible](https://dismissible.io) API using the "all in one" dismissible api library.

## Features

This starter kit comes fully configured out of the box with:

- **NestJS with Fastify server** - A high-performance, lightweight web framework
- **@dismissible/nestjs-dismissible** - The official Dismissible library for NestJS integration
- **@dismissible/nestjs-postgres-storage** - PostgreSQL-based persistence for storing dismissible data

## Configuration

All configuration is managed through environment files located in:

```
apis/aio-nestjs-dismissible/config/.env.yaml
```

You can customize the following settings:

- Database connection parameters
- Server port and host
- Dismissible-specific settings
- Any additional environment variables

## Extensibility

This implementation is designed to be extensible. You can easily add additional NestJS modules and features on top of the base dismissible functionality. The modular architecture allows you to:

- Add authentication modules
- Integrate with other services
- Extend the data models
- Add custom controllers and services

## Getting Started

The fastest way to get up and running with Dismissible is one of the following options:

1. **This all-in-one NestJS starter** - Clone this repository and run locally
2. **Docker image** - Use `dismissibleio/dismissible-api:latest` for containerized deployment

For Docker deployment:

```bash
docker run -p 3000:3000 dismissibleio/dismissible-api:latest
```

## Development

To run this project locally:

```bash
# Install dependencies
npm install

# Start development server
npm run start:dev

# Build for production
npm run build

# Start production server
npm run start:prod
```

## Documentation

For more information about the Dismissible library and its features, please refer to:

- [Dismissible Documentation](https://docs.dismissible.io)
- [Dismissible API GitHub Repository](https://github.com/DismissibleIo/dismissible-api)
- [NestJS Documentation](https://docs.nestjs.com)

## License

This project is licensed under the MIT License.
