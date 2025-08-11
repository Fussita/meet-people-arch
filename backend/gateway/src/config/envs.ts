import { configDotenv } from 'dotenv';
import * as joi from 'joi';
import { join } from 'path';

configDotenv(
    { path: join(__dirname, '../../../.env-gateway') }
)

interface EnvVars {
    APP_PORT: number;
    RABBITMQ_HOST: string;
}

const envsSchema = joi.object({
    APP_PORT: joi.number().required(),
    RABBITMQ_HOST: joi.string().required(),
}).unknown(true);

const {error, value} = envsSchema.validate(process.env);
if (error) throw new Error(`Config validation error: ${error.message}`)

const envVars: EnvVars = value

export const envs = {
    app_port: envVars.APP_PORT,
    rabbitmq_host: envVars.RABBITMQ_HOST
}