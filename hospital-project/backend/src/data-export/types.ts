export type ExportRow = Record<string, unknown>;

export interface DatasetConfig {
  url: string;
  limit: number;
  outputFile: string;
}

export type OutputType = 'console' | 'kafka' | 'redis';

export interface KafkaOutputConfig {
  clientId: string;
  brokers: string[];
  topic: string;
}

export interface RedisOutputConfig {
  url: string;
  listKey: string;
}

export interface OutputConfig {
  type: OutputType;
  kafka?: KafkaOutputConfig;
  redis?: RedisOutputConfig;
}

export interface AppConfig {
  dataset: DatasetConfig;
  output: OutputConfig;
}