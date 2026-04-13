import { readFile } from 'node:fs/promises';
import * as path from 'node:path';
import { AppConfig } from './types';

const DEFAULT_CONFIG_PATH = 'config/export.config.json';

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function ensureBaseConfig(config: Partial<AppConfig>): asserts config is AppConfig {
  if (!config.dataset) {
    throw new Error('Missing "dataset" section in export config.');
  }

  if (!config.output) {
    throw new Error('Missing "output" section in export config.');
  }

  if (!isNonEmptyString(config.dataset.url)) {
    throw new Error('"dataset.url" must be a non-empty string.');
  }

  if (typeof config.dataset.limit !== 'number' || config.dataset.limit <= 0) {
    throw new Error('"dataset.limit" must be a positive number.');
  }

  if (!isNonEmptyString(config.dataset.outputFile)) {
    throw new Error('"dataset.outputFile" must be a non-empty string.');
  }

  if (!isNonEmptyString(config.output.type)) {
    throw new Error('"output.type" must be one of: console, kafka, redis.');
  }

  if (!['console', 'kafka', 'redis'].includes(config.output.type)) {
    throw new Error('"output.type" must be one of: console, kafka, redis.');
  }

  if (config.output.type === 'kafka' && !config.output.kafka) {
    throw new Error('"output.kafka" section is required when output.type="kafka".');
  }

  if (config.output.type === 'redis' && !config.output.redis) {
    throw new Error('"output.redis" section is required when output.type="redis".');
  }
}

export async function loadExportConfig(configPathFromCli?: string): Promise<AppConfig> {
  const rawConfigPath = configPathFromCli ?? process.env.EXPORT_CONFIG_PATH ?? DEFAULT_CONFIG_PATH;
  const resolvedConfigPath = path.resolve(process.cwd(), rawConfigPath);
  const configAsText = await readFile(resolvedConfigPath, 'utf-8');
  const parsedConfig = JSON.parse(configAsText) as Partial<AppConfig>;

  ensureBaseConfig(parsedConfig);
  return parsedConfig;
}
