FROM dismissibleio/dismissible-api:latest

# Switch to root to install packages and set permissions
USER root

# Install New Relic Node.js agent globally to avoid modifying existing node_modules
RUN npm install -g newrelic

# Copy custom entrypoint and make executable
COPY --chmod=755 docker-entrypoint.sh /app/docker-entrypoint.sh

# Restore ownership and switch back to non-root user
RUN chown -R nestjs:nodejs /app
USER nestjs

# New Relic configuration (no config file mode)
ENV NEW_RELIC_NO_CONFIG_FILE=true
ENV NEW_RELIC_LICENSE_KEY=
ENV NEW_RELIC_APP_NAME=

# Enable core monitoring features
ENV NEW_RELIC_DISTRIBUTED_TRACING_ENABLED=true
ENV NEW_RELIC_SPAN_EVENTS_ENABLED=true
ENV NEW_RELIC_TRANSACTION_TRACER_ENABLED=true
ENV NEW_RELIC_ERROR_COLLECTOR_ENABLED=true

# Application logging
ENV NEW_RELIC_APPLICATION_LOGGING_ENABLED=true
ENV NEW_RELIC_APPLICATION_LOGGING_FORWARDING_ENABLED=true
ENV NEW_RELIC_APPLICATION_LOGGING_METRICS_ENABLED=true

# Log level (info, debug, trace, warn, error)
ENV NEW_RELIC_LOG_LEVEL=info

CMD ["/app/docker-entrypoint.sh"]
