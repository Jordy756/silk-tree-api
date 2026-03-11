import 'dotenv/config';

export class Environment {
  private static instance: Environment;

  public readonly port: number;
  public readonly nodeEnv: string;

  private constructor() {
    this.port = parseInt(process.env.PORT ?? '3000', 10);
    this.nodeEnv = process.env.NODE_ENV ?? 'development';
  }

  public static getInstance(): Environment {
    if (!Environment.instance) {
      Environment.instance = new Environment();
    }
    return Environment.instance;
  }

  public get isDevelopment(): boolean {
    return this.nodeEnv === 'development';
  }

  public get isProduction(): boolean {
    return this.nodeEnv === 'production';
  }
}

export const env = Environment.getInstance();
