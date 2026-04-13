import { createClient } from 'redis';
import { ExportRow, RedisOutputConfig } from '../types';
import { OutputStrategy } from './output-strategy';

export class RedisOutputStrategy implements OutputStrategy {
  private constructor(
    private readonly client: ReturnType<typeof createClient>,
    private readonly listKey: string,
  ) {}

  static async create(config: RedisOutputConfig): Promise<RedisOutputStrategy> {
    const client = createClient({ url: config.url });
    await client.connect();
    return new RedisOutputStrategy(client, config.listKey);
  }

  async write(row: ExportRow): Promise<void> {
    await this.client.rPush(this.listKey, JSON.stringify(row));
  }

  async close(): Promise<void> {
    if (this.client.isOpen) {
      await this.client.quit();
    }
  }
}
