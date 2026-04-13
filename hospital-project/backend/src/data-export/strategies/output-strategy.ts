import { ExportRow } from '../types';

export interface OutputStrategy {
  write(row: ExportRow): Promise<void>;
  close(): Promise<void>;
}
