import { ExportRow } from '../types';
import { OutputStrategy } from './output-strategy';

export class ConsoleOutputStrategy implements OutputStrategy {
  async write(row: ExportRow): Promise<void> {
    console.log(JSON.stringify(row));
  }

  async close(): Promise<void> {
    return Promise.resolve();
  }
}
