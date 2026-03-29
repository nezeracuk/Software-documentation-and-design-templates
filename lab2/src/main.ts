import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ImportService } from './business-logic';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const args = process.argv.slice(2);
  if (args.includes('--import')) {
    const csvIndex = args.indexOf('--import');
    const csvPath = args[csvIndex + 1];
    if (!csvPath) {
      console.error('Usage: npm start -- --import <path-to-csv>');
      process.exit(1);
    }
    const importService = app.get(ImportService);
    await importService.importFromCsv(csvPath);
  }

  await app.close();
}

bootstrap();
