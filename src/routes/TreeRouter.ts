import { Router } from 'express';
import { TreeController } from '../controllers/TreeController';
import { TreeService } from '../services/TreeService';

export class TreeRouter {
  public readonly router: Router;
  private readonly controller: TreeController;

  constructor() {
    this.router = Router();
    this.controller = new TreeController(new TreeService());
    this.registerRoutes();
  }

  private registerRoutes(): void {
    this.router.get('/', this.controller.getAll);
    this.router.get('/:id', this.controller.getById);
    this.router.post('/', this.controller.create);
    this.router.put('/:id', this.controller.update);
    this.router.delete('/:id', this.controller.delete);
  }
}
