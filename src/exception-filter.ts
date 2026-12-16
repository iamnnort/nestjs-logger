import { type ArgumentsHost, Catch, type ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';
import type { Response } from 'express';

@Catch()
export class LoggerExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    if (exception instanceof HttpException) {
      const statusCode = exception.getStatus();
      const errorResponse = exception.getResponse();

      if (typeof errorResponse === 'string') {
        return response.status(statusCode).json({
          message: errorResponse,
          statusCode: statusCode,
        });
      }

      return response.status(statusCode).json({
        message: errorResponse['message'],
        messageCode: errorResponse['messageCode'],
        statusCode: statusCode,
        data: errorResponse['data'],
      });
    }

    response.status(HttpStatus.INTERNAL_SERVER_ERROR).json({
      message: 'Something went wrong',
      statusCode: HttpStatus.INTERNAL_SERVER_ERROR,
    });
  }
}
