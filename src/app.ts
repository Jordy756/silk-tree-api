import express, { Application } from 'express';
import { TreeRouter } from './routes/TreeRouter';
import { ErrorHandler } from './middlewares/ErrorHandler';

export class App {
  public readonly express: Application;
  private readonly apiPrefix: string = '/api/v1';

  constructor() {
    this.express = express();
    this.setupMiddlewares();
    this.setupRoutes();
    this.setupErrorHandlers();
  }

  private setupMiddlewares(): void {
    this.express.use(express.json());
    this.express.use(express.urlencoded({ extended: true }));
  }

  private setupRoutes(): void {
    this.express.get(`${this.apiPrefix}/health`, (_req, res) => {
      res.status(200).json({ success: true, message: 'Silk Tree API is running' });
    });

    const treeRouter = new TreeRouter();
    this.express.use(`${this.apiPrefix}/trees`, treeRouter.router);
  }

  private setupErrorHandlers(): void {
    this.express.use(ErrorHandler.notFound);
    this.express.use(ErrorHandler.handle);
  }
}
