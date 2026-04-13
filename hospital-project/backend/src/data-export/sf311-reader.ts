import { DatasetConfig, ExportRow } from './types';

export async function readSf311Cases(datasetConfig: DatasetConfig): Promise<ExportRow[]> {
  const requestUrl = new URL(datasetConfig.url);
  requestUrl.searchParams.set('$limit', String(datasetConfig.limit));

  const response = await fetch(requestUrl);
  if (!response.ok) {
    throw new Error(`Unable to fetch dataset: ${response.status} ${response.statusText}`);
  }

  const payload = (await response.json()) as unknown;
  if (!Array.isArray(payload)) {
    throw new Error('Unexpected dataset format: expected an array of rows.');
  }

  return payload as ExportRow[];
}
