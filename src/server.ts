import { App } from './app';
import { env } from './config/Environment';

class Server {
  private readonly app: App;

  constructor() {
    this.app = new App();
  }

  public start(): void {
    this.app.express.listen(env.port, () => {
      console.log(`[Server] Silk Tree API running on port ${env.port} in ${env.nodeEnv} mode`);
      console.log(`[Server] Health check: http://localhost:${env.port}/api/v1/health`);
    });
  }
}

const server = new Server();
server.start();
