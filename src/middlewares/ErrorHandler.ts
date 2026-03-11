import { Request, Response, NextFunction } from 'express';
import { IApiResponse } from '../interfaces/IApiResponse';

export class ErrorHandler {
  public static notFound(req: Request, res: Response): void {
    const response: IApiResponse<null> = {
      success: false,
      message: `Route '${req.method} ${req.originalUrl}' not found`,
    };
    res.status(404).json(response);
  }

  public static handle(
    err: Error,
    req: Request,
    res: Response,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _next: NextFunction,
  ): void {
    console.error(`[Error] ${err.message}`, err.stack);
    const response: IApiResponse<null> = {
      success: false,
      message: 'Internal server error',
      errors: [err.message],
    };
    res.status(500).json(response);
  }
}
