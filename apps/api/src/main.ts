import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { configureApp, SWAGGER_PATH } from './common/http/configure-app.js';
import { EnvValidationError, loadEnvFiles, parseEnv } from './config/env.js';

function loadConfig() {
  loadEnvFiles();
  try {
    return parseEnv(process.env);
  } catch (error) {
    // Thông báo chỉ gồm tên biến và lý do, không chứa giá trị.
    if (error instanceof EnvValidationError) {
      new Logger('Bootstrap').error(error.message);
      process.exit(1);
    }
    throw error;
  }
}

// Lưu ý: API không chạy migration khi khởi động. Migration chỉ chạy thủ công bằng Prisma CLI.
async function bootstrap() {
  const config = loadConfig();
  const app = await NestFactory.create(AppModule.forRoot(config));
  configureApp(app, config);
  app.enableShutdownHooks();
  await app.listen(config.port);

  const logger = new Logger('Bootstrap');
  logger.log(`API listening on port ${config.port} (${config.nodeEnv})`);
  if (config.swagger.enabled) logger.log(`Swagger UI at /${SWAGGER_PATH}`);
}
await bootstrap();
