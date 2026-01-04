<p align="center">
  <a href="https://dismissible.io" target="_blank"><img src="https://raw.githubusercontent.com/DismissibleIo/dismissible-api/main/docs/images/dismissible_logo.png" width="240" alt="Dismissible" /></a>
</p>

<p align="center">Never Show The Same Thing Twice!</p>
<p align="center">
    <a href="https://www.npmjs.com/package/@dismissible/nestjs-core" target="_blank"><img src="https://img.shields.io/npm/v/@dismissible/nestjs-core.svg" alt="NPM Version" /></a>
    <a href="https://hub.docker.com/r/dismissibleio/dismissible-api" target="_blank"><img src="https://img.shields.io/docker/v/dismissibleio/dismissible-api.svg" alt="Docker Version" /></a>
    <a href="https://github.com/dismissibleio/dismissible-api/blob/main/LICENSE" target="_blank"><img src="https://img.shields.io/npm/l/@dismissible/nestjs-core.svg" alt="Package License" /></a>
    <a href="https://www.npmjs.com/package/@dismissible/nestjs-core" target="_blank"><img src="https://img.shields.io/npm/dm/@dismissible/nestjs-core.svg" alt="NPM Downloads" /></a>
    <a href="https://github.com/dismissibleio/dismissible-api" target="_blank"><img alt="GitHub Actions Workflow Status" src="https://img.shields.io/github/actions/workflow/status/dismissibleio/dismissible-api/release.yml" /></a>
    <a href="https://paypal.me/joshstuartx" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" /></a>
</p>

Dismissible manages the state of your UI elements across sessions, so your users see what matters, once! No more onboarding messages reappearing on every tab, no more notifications haunting users across devices. Dismissible syncs dismissal state everywhere, so every message is intentional, never repetitive.

## About This Repository

This repository contains custom examples demonstrating different ways to use [dismissible.io](https://dismissible.io) in NestJS applications and Docker deployments.

## Quick Start

### API Examples

The `apis` folder contains two NestJS examples:

**All-in-One Implementation** (`apis/aio-nestjs-dismissible`):

```bash
npm run serve:aio-nestjs-dismissible
```

**Default Module Implementation** (`apis/nestjs-dismissible-default`):

```bash
npm run serve:nestjs-dismissible-default
```

### Docker Example

The `docker/custom-entrypoint` folder contains a custom Docker image with New Relic APM support:

```bash
cd docker/custom-entrypoint
docker build -t dismissible-api-newrelic .
docker run -p 3001:3001 -e DISMISSIBLE_STORAGE_TYPE=memory dismissible-api-newrelic
```

See the [docker/custom-entrypoint/README.md](docker/custom-entrypoint/README.md) for detailed configuration options.
