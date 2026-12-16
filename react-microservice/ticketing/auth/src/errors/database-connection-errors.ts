export class DatabaseConnetionError extends Error {
  reason = 'Error connecting to database'
  constructor() {
    super()

    // Only needed for extending built in classes
    Object.setPrototypeOf(this, DatabaseConnetionError.prototype)
  }
}
