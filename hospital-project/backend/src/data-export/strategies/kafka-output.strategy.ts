import { Kafka, Producer } from 'kafkajs';
import { ExportRow, KafkaOutputConfig } from '../types';
import { OutputStrategy } from './output-strategy';

export class KafkaOutputStrategy implements OutputStrategy {
  private constructor(
    private readonly producer: Producer,
    private readonly topic: string,
  ) {}

  static async create(config: KafkaOutputConfig): Promise<KafkaOutputStrategy> {
    const kafka = new Kafka({
      clientId: config.clientId,
      brokers: config.brokers,
    });

    const producer = kafka.producer();
    await producer.connect();
    return new KafkaOutputStrategy(producer, config.topic);
  }

  async write(row: ExportRow): Promise<void> {
    await this.producer.send({
      topic: this.topic,
      messages: [{ value: JSON.stringify(row) }],
    });
  }

  async close(): Promise<void> {
    await this.producer.disconnect();
  }
}
