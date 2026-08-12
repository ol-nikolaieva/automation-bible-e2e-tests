import * as dotenv from "dotenv";
import * as path from "path";
import Joi from "joi";

// Load environment variables from .env file
dotenv.config({ path: path.resolve(__dirname, "../.env") });

const envSchema = Joi.object({
  HEADLESS_BROWSER: Joi.boolean(),
  WORKERS: Joi.number().integer().min(1),
  RETRY_FAILED: Joi.number().integer().min(0),
  MAX_TEST_RUNTIME: Joi.number().integer().min(1000),
  BASE_URL: Joi.string().uri().required(),
  EMAIL: Joi.string().required(),
  PASSWORD: Joi.string().required(),
  INVALID_PASSWORD: Joi.string().required(),
}).unknown(true);

const envVars = envSchema.validate(process.env, {
  allowUnknown: true,
  abortEarly: false,
});

// if (envVars.error) {
//   throw new Error(`Invalid configuration: ${envVars.error.message}`);
// }

export class Config {
  static readonly HEADLESS_BROWSER: boolean = envVars.value.HEADLESS_BROWSER;
  static readonly WORKERS: number = envVars.value.WORKERS;
  static readonly RETRY_FAILED: number = envVars.value.RETRY_FAILED;
  static readonly MAX_TEST_RUNTIME: number = envVars.value.MAX_TEST_RUNTIME;
  static readonly BASE_URL: string = envVars.value.BASE_URL;
  static readonly EMAIL: string = envVars.value.EMAIL;
  static readonly PASSWORD: string = envVars.value.PASSWORD;
  static readonly INVALID_PASSWORD: string = envVars.value.INVALID_PASSWORD;
}
