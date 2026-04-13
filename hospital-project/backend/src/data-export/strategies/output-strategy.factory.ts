import { OutputConfig } from '../types';
import { ConsoleOutputStrategy } from './console-output.strategy';
import { KafkaOutputStrategy } from './kafka-output.strategy';
import { RedisOutputStrategy } from './redis-output.strategy';
import { OutputStrategy } from './output-strategy';

export class OutputStrategyFactory {
  static async create(config: OutputConfig): Promise<OutputStrategy> {
    if (config.type === 'console') {
      return new ConsoleOutputStrategy();
    }

    if (config.type === 'kafka') {
      if (!config.kafka) {
        throw new Error('Kafka config is missing.');
      }

      return KafkaOutputStrategy.create(config.kafka);
    }

    if (!config.redis) {
      throw new Error('Redis config is missing.');
    }

    return RedisOutputStrategy.create(config.redis);
  }
}