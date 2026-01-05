import { Router } from 'express'
import {
  createProduct,
  deleteProduct,
  getProductById,
  getProducts,
  updateAvailability,
  updateProduct,
} from './handlers/product'
import {
  productIdValidation,
  productUpdateValidation,
  productValidationRules,
} from './middleware/product.validator'
import { handleInputErrors } from './middleware'

const router = Router()

/**
 * @swagger
 * components:
 *      schemas:
 *          Product:
 *              type: object
 *              properties:
 *                  id:
 *                      type: integer
 *                      description: The Product ID
 *                      example: 1
 *                  name:
 *                      type: string
 *                      description: The Product Name
 *                      example: Monitor Curvo 49 Pulgaddas
 *                  price:
 *                      type: number
 *                      description: The Product Price
 *                      example: 300
 *                  availability:
 *                      type: boolean
 *                      description: The Product Availability
 *                      example: true
 */

router.get('/', getProducts)
/**
 * @swagger
 * /api/v1/products:
 *      get:
 *          summary: Get a list of products
 *          tags:
 *              - Products
 *          description: Return a list of products
 *          responses:
 *              200:
 *                  description: Successful response
 *                  content:
 *                      application/json:
 *                          schema:
 *                              type: array
 *                              items:
 *                                  $ref: '#/components/schemas/Product'
 */

router.get('/:id', productIdValidation, handleInputErrors, getProductById)
/**
 * @swagger
 * /api/v1/products/{id}:
 *      get:
 *          summary: Get a product by ID
 *          tags:
 *              - Products
 *          description: Return product's details based on its ID
 *          parameters:
 *            - in: path
 *              name: id
 *              description: Product's ID
 *              required: true
 *              schema:
 *                  type: integer
 *          responses:
 *              200:
 *                  description: Successful Response
 *                  content:
 *                      application/json:
 *                          schema:
 *                              $ref: '#/components/schemas/Product'
 *              400:
 *                  description: Not found
 *              404:
 *                  description: Bad request - Invalid ID
 */

router.post('/', productValidationRules, handleInputErrors, createProduct)
/**
 * @swagger
 * /api/v1/products:
 *      post:
 *          summary: Create a new product
 *          tags:
 *              - Products
 *          description: Return a new database's record
 *          requestBody:
 *              required: true
 *              content:
 *                  application/json:
 *                      schema:
 *                          type: object
 *                          properties:
 *                              name:
 *                                  type: string
 *                                  example: "Monitor Curvo 49 Pulgadas"
 *                              price:
 *                                  type: number
 *                                  example: 399
 *          responses:
 *              201:
 *                  description: Product created successfuly
 *                  content:
 *                      application/json:
 *                            schema:
 *                                $ref: '#/components/schemas/Product'
 *              400:
 *                  description: Bad request - Invalid data
 */

router.put(
  '/:id',
  productUpdateValidation,
  productValidationRules,
  handleInputErrors,
  updateProduct
)
/**
 * @swagger
 * /api/v1/products/{id}:
 *      put:
 *          summary: Update a product
 *          tags:
 *              - Products
 *          description: Return product's details based on its ID
 *          parameters:
 *            - in: path
 *              name: id
 *              description: Product's ID
 *              required: true
 *              schema:
 *                  type: integer
 *          requestBody:
 *              required: true
 *              content:
 *                  application/json:
 *                      schema:
 *                          type: object
 *                          properties:
 *                              name:
 *                                  type: string
 *                                  example: "Teclado Gamer"
 *                              price:
 *                                  type: number
 *                                  example: 39
 *                              availability:
 *                                  type: boolean
 *                                  example: true
 *          responses:
 *              200:
 *                  description: Product updated successfuly
 *                  content:
 *                      application/json:
 *                            schema:
 *                                $ref: '#/components/schemas/Product'
 *              400:
 *                  description: Bad request - Invalid ID or invalid input data
 *              404:
 *                  description: Product not found
 */

router.patch('/:id', productIdValidation, handleInputErrors, updateAvailability)
/**
 * @swagger
 * /api/v1/products/{id}:
 *      patch:
 *          summary: Update product availability
 *          tags:
 *              - Products
 *          description: Return product's details based on its ID
 *          parameters:
 *            - in: path
 *              name: id
 *              description: Product's ID
 *              required: true
 *              schema:
 *                  type: integer
 *          responses:
 *              200:
 *                  description: Product updated successfuly
 *                  content:
 *                      application/json:
 *                            schema:
 *                                $ref: '#/components/schemas/Product'
 *              400:
 *                  description: Bad request - Invalid ID
 *              404:
 *                  description: Product not found
 */

router.delete('/:id', productIdValidation, handleInputErrors, deleteProduct)
/**
 * @swagger
 * /api/v1/products/{id}:
 *      delete:
 *          summary: Delete a product
 *          tags:
 *              - Products
 *          description: Return a confirmation message
 *          parameters:
 *            - in: path
 *              name: id
 *              description: Product's ID
 *              required: true
 *              schema:
 *                  type: integer
 *          responses:
 *              200:
 *                  description: Product deleted successfuly
 *                  content:
 *                      application/json:
 *                            schema:
 *                                type: string
 *                                value: "Producto eliminado"
 *              400:
 *                  description: Bad request - Invalid ID
 *              404:
 *                  description: Product not found
 */

export default router
