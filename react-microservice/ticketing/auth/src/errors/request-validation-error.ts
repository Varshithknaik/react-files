import { ValidationError } from 'express-validator'

export class RequestValidationError extends Error {
  constructor(private errors: ValidationError[]) {
    super()

    // Only needed for extending built in classes
    Object.setPrototypeOf(this, RequestValidationError.prototype)
  }
}
