export class AppError extends Error {
  public readonly statusCode: number;

  constructor(message: string, statusCode: number = 400) {
    super(message);
    this.statusCode = statusCode;
    this.name = 'AppError';
  }
}

export const Errors = {
  notFound: (resource: string = 'Recurso') => 
    new AppError(`${resource} não encontrado(a)`, 404),

  invalidData: (message: string = 'Dados inválidos') => 
    new AppError(message, 400),

  unauthorized: (message: string = 'Não autorizado') => 
    new AppError(message, 401),

  forbidden: (message: string = 'Acesso negado') => 
    new AppError(message, 403),

  internal: (message: string = 'Erro interno do servidor') => 
    new AppError(message, 500),
};