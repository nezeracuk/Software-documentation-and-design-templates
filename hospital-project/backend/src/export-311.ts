import { loadExportConfig } from './data-export/config-loader';
import { readRowsFromFile, saveRowsToFile } from './data-export/file-writer';
import { readSf311Cases } from './data-export/sf311-reader';
import { OutputStrategyFactory } from './data-export/strategies/output-strategy.factory';

async function run(): Promise<void> {
  const configPathFromCli = process.argv[2];
  const config = await loadExportConfig(configPathFromCli);

  const rows = await readSf311Cases(config.dataset);
  const savedPath = await saveRowsToFile(rows, config.dataset.outputFile);
  const rowsFromFile = await readRowsFromFile(config.dataset.outputFile);

  const outputStrategy = await OutputStrategyFactory.create(config.output);

  try {
    for (const row of rowsFromFile) {
      await outputStrategy.write(row);
    }
  } finally {
    await outputStrategy.close();
  }

  console.log(`Fetched ${rows.length} rows from SF 311 dataset.`);
  console.log(`Read ${rowsFromFile.length} rows from saved file.`);
  console.log(`Saved rows to ${savedPath}`);
  console.log(`Output target: ${config.output.type}`);
}

run().catch((error: unknown) => {
  console.error('Export failed:', error);
  process.exit(1);
});
