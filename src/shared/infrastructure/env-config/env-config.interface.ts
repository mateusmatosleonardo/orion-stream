export interface EnvConfig {
  getPort(): number;
  getNodeEnv(): string;
  getDatabaseUrl(): string;
  getJwtSecret(): string;
  getJwtExpiresIn(): string;
  // getJwtRefreshSecret(): string;
  // getJwtRefreshExpiresIn(): string;
}
