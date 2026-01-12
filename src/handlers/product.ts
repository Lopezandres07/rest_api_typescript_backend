import { Request, Response } from 'express'
import Product from '../models/Product.model'

export const getProducts = async (_req: Request, res: Response) => {
  const products = await Product.findAll({
    attributes: {
      exclude: ['createdAt', 'updatedAt'],
    },
    order: [['id', 'DESC']],
  })
  res.json({ data: products })
}

export const getProductById = async (req: Request, res: Response) => {
  const { id } = req.params
  const product = await Product.findByPk(String(id))
  if (!product) {
    res.status(404).json({
      error: 'Producto no encontrado',
    })
    return
  }
  res.json({ data: product })
}

export const createProduct = async (req: Request, res: Response) => {
  const product = new Product(req.body)
  const savedProduct = await product.save()
  res.status(201).json({ data: savedProduct })
}

export const updateProduct = async (req: Request, res: Response) => {
  const { id } = req.params
  const product = await Product.findByPk(String(id))
  if (!product) {
    res.status(404).json({
      error: 'Producto no encontrado',
    })
    return
  }
  await product.update(req.body)
  await product.save()
  res.json({ data: product })
}

export const updateAvailability = async (req: Request, res: Response) => {
  const { id } = req.params
  const product = await Product.findByPk(String(id))
  if (!product) {
    res.status(404).json({
      error: 'Producto no encontrado',
    })
    return
  }
  product.availability = !product.dataValues.availability
  product.save()
  res.json({ data: product })
}

export const deleteProduct = async (req: Request, res: Response) => {
  const { id } = req.params
  const product = await Product.findByPk(String(id))
  if (!product) {
    res.status(404).json({
      error: 'Producto no encontrado',
    })
    return
  }
  await product.destroy()
  res.json({ data: 'Producto eliminado' })
}
