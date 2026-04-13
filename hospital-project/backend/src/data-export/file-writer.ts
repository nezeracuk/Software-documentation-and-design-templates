import { mkdir, readFile, writeFile } from 'node:fs/promises';
import * as path from 'node:path';
import { ExportRow } from './types';

export async function saveRowsToFile(rows: ExportRow[], filePath: string): Promise<string> {
  const resolvedPath = path.resolve(process.cwd(), filePath);
  await mkdir(path.dirname(resolvedPath), { recursive: true });
  await writeFile(resolvedPath, JSON.stringify(rows, null, 2), 'utf-8');
  return resolvedPath;
}

export async function readRowsFromFile(filePath: string): Promise<ExportRow[]> {
  const resolvedPath = path.resolve(process.cwd(), filePath);
  const fileContent = await readFile(resolvedPath, 'utf-8');
  const parsedRows = JSON.parse(fileContent) as unknown;

  if (!Array.isArray(parsedRows)) {
    throw new Error('Stored dataset has invalid format: expected an array of rows.');
  }

  return parsedRows as ExportRow[];
}
