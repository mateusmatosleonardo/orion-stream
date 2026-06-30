export interface EnvConfig {
  getPort(): number;
  getNodeEnv(): string;
  getDatabaseUrl(): string;
  getJwtSecret(): string;
  // getJwtRefreshSecret(): string;
  getJwtExpiresIn(): string;
  // getJwtRefreshExpiresIn(): string;
}
