import { body, param } from 'express-validator'

export const productValidationRules = [
  body('name')
    .notEmpty()
    .withMessage('El nombre del productor no puede ir vacio'),

  body('price')
    .isNumeric()
    .withMessage('El valor no es válido')
    .notEmpty()
    .withMessage('El precio del producto no puede ir vacio')
    .custom((value) => value > 0)
    .withMessage('El precio debe ser mayor a cero'),
]

export const productIdValidation = [
  param('id').isInt().withMessage('ID no válido'),
]

export const productUpdateValidation = [
  param('id').isInt().withMessage('ID no válido'),

  body('availability')
    .isBoolean()
    .withMessage('Valor para disponibilidad no válido'),
]
