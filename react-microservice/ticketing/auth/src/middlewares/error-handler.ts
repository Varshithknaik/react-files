import { NextFunction, Request, Response } from 'express'
import { DatabaseConnetionError } from '../errors/database-connection-errors'
import { RequestValidationError } from '../errors/request-validation-error'

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof RequestValidationError) {
    console.log('handling this error as a request validation error')
  }

  if (err instanceof DatabaseConnetionError) {
    console.log('handling this error as a db connection error')
  }
  res.status(400).send({
    message: err.message || 'Something went wrong',
  })
}
