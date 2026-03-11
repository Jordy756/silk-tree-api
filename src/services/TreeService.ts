import { Tree } from '../models/Tree';
import { ITree, ICreateTreeDTO, IUpdateTreeDTO } from '../interfaces/ITree';

export class TreeService {
  private readonly trees: Map<string, Tree> = new Map();

  public getAll(): ITree[] {
    return Array.from(this.trees.values()).map((tree) => tree.toJSON());
  }

  public getById(id: string): ITree | null {
    const tree = this.trees.get(id);
    return tree ? tree.toJSON() : null;
  }

  public create(data: ICreateTreeDTO): ITree {
    const tree = new Tree(data);
    this.trees.set(tree.id, tree);
    return tree.toJSON();
  }

  public update(id: string, data: IUpdateTreeDTO): ITree | null {
    const tree = this.trees.get(id);
    if (!tree) return null;
    tree.update(data);
    return tree.toJSON();
  }

  public delete(id: string): boolean {
    return this.trees.delete(id);
  }
}
