import { Request, Response } from 'express';
import { TreeService } from '../services/TreeService';
import { ICreateTreeDTO, IUpdateTreeDTO } from '../interfaces/ITree';
import { IApiResponse } from '../interfaces/IApiResponse';

export class TreeController {
  constructor(private readonly treeService: TreeService) {}

  public getAll = (req: Request, res: Response): void => {
    const trees = this.treeService.getAll();
    const response: IApiResponse<typeof trees> = {
      success: true,
      message: 'Trees retrieved successfully',
      data: trees,
    };
    res.status(200).json(response);
  };

  public getById = (req: Request, res: Response): void => {
    const id = req.params['id'] as string;
    const tree = this.treeService.getById(id);

    if (!tree) {
      const response: IApiResponse<null> = {
        success: false,
        message: `Tree with id '${id}' not found`,
      };
      res.status(404).json(response);
      return;
    }

    const response: IApiResponse<typeof tree> = {
      success: true,
      message: 'Tree retrieved successfully',
      data: tree,
    };
    res.status(200).json(response);
  };

  public create = (req: Request, res: Response): void => {
    const body = req.body as ICreateTreeDTO;
    const errors = this.validateCreateDTO(body);

    if (errors.length > 0) {
      const response: IApiResponse<null> = {
        success: false,
        message: 'Validation failed',
        errors,
      };
      res.status(400).json(response);
      return;
    }

    const tree = this.treeService.create(body);
    const response: IApiResponse<typeof tree> = {
      success: true,
      message: 'Tree created successfully',
      data: tree,
    };
    res.status(201).json(response);
  };

  public update = (req: Request, res: Response): void => {
    const id = req.params['id'] as string;
    const body = req.body as IUpdateTreeDTO;
    const errors = this.validateUpdateDTO(body);

    if (errors.length > 0) {
      const response: IApiResponse<null> = {
        success: false,
        message: 'Validation failed',
        errors,
      };
      res.status(400).json(response);
      return;
    }

    const tree = this.treeService.update(id, body);

    if (!tree) {
      const response: IApiResponse<null> = {
        success: false,
        message: `Tree with id '${id}' not found`,
      };
      res.status(404).json(response);
      return;
    }

    const response: IApiResponse<typeof tree> = {
      success: true,
      message: 'Tree updated successfully',
      data: tree,
    };
    res.status(200).json(response);
  };

  public delete = (req: Request, res: Response): void => {
    const id = req.params['id'] as string;
    const deleted = this.treeService.delete(id);

    if (!deleted) {
      const response: IApiResponse<null> = {
        success: false,
        message: `Tree with id '${id}' not found`,
      };
      res.status(404).json(response);
      return;
    }

    const response: IApiResponse<null> = {
      success: true,
      message: 'Tree deleted successfully',
    };
    res.status(200).json(response);
  };

  private validateCreateDTO(body: ICreateTreeDTO): string[] {
    const errors: string[] = [];
    if (!body.name || typeof body.name !== 'string') errors.push('name is required and must be a string');
    if (!body.species || typeof body.species !== 'string') errors.push('species is required and must be a string');
    if (body.height === undefined || typeof body.height !== 'number') errors.push('height is required and must be a number');
    if (body.age === undefined || typeof body.age !== 'number') errors.push('age is required and must be a number');
    if (!body.location || typeof body.location !== 'string') errors.push('location is required and must be a string');
    return errors;
  }

  private validateUpdateDTO(body: IUpdateTreeDTO): string[] {
    const errors: string[] = [];
    if (body.name !== undefined && typeof body.name !== 'string') errors.push('name must be a string');
    if (body.species !== undefined && typeof body.species !== 'string') errors.push('species must be a string');
    if (body.height !== undefined && typeof body.height !== 'number') errors.push('height must be a number');
    if (body.age !== undefined && typeof body.age !== 'number') errors.push('age must be a number');
    if (body.location !== undefined && typeof body.location !== 'string') errors.push('location must be a string');
    return errors;
  }
}
