import { CustomError } from './custom-error'

export class DatabaseConnetionError extends CustomError {
  statusCode = 500
  reason = 'Error connecting to database'
  constructor() {
    super('Error connecting to database')

    // Only needed for extending built in classes
    Object.setPrototypeOf(this, DatabaseConnetionError.prototype)
  }

  serializeErrors() {
    return [{ message: this.reason }]
  }
}
