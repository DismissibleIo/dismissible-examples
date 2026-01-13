import { IDismissibleLogger, LogLevel } from '@dismissible/nestjs-logger';
import { PinoLogger as NestPinoLogger } from 'nestjs-pino';
import { Injectable, Scope } from '@nestjs/common';

@Injectable({ scope: Scope.TRANSIENT })
export class PinoLogger extends NestPinoLogger implements IDismissibleLogger {
  setLogLevels(levels: LogLevel[]): void {
    // Pino uses a single minimum level, so use the lowest (most verbose) from the array
    const levelPriority: Record<LogLevel, number> = {
      verbose: 10,
      debug: 20,
      log: 30,
      warn: 40,
      error: 50,
      fatal: 60,
    };
    const minLevel = levels.reduce(
      (min, level) => (levelPriority[level] < levelPriority[min] ? level : min),
      levels[0],
    );
    this.logger.level = minLevel === 'verbose' ? 'trace' : minLevel;
  }

  log(message: string, context?: object): void {
    this.info(context ?? {}, message);
  }
}
