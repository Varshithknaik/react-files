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
    const formattedErrors = err.errors.map((error) => {
      if (error.type === 'field') {
        return { message: error.msg, field: error.path }
      }
    })
    return res.status(400).send({ errors: formattedErrors })
  }
  if (err instanceof DatabaseConnetionError) {
    res.status(500).send({ errors: [{ message: err.reason }] })
  }
  res.status(400).send({
    message: err.message || 'Something went wrong',
  })
}
