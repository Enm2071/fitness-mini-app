import type { RequestHandler } from 'express'
import type { ZodTypeAny } from 'zod'

export function validateBody(schema: ZodTypeAny): RequestHandler {
  return (req, _res, next) => {
    req.body = schema.parse(req.body)
    next()
  }
}

export function validateQuery(schema: ZodTypeAny): RequestHandler {
  return (req, _res, next) => {
    schema.parse(req.query)
    next()
  }
}

export function validateParams(schema: ZodTypeAny): RequestHandler {
  return (req, _res, next) => {
    schema.parse(req.params)
    next()
  }
}
