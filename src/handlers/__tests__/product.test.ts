import request from 'supertest'
import server from '../../server'

describe('GET /api/v1/products', () => {
  let res: request.Response

  beforeAll(async () => {
    res = await request(server).get('/api/v1/products')
  })

  it('Should validate if endpoint URL exists', () => {
    expect(res.status).not.toBe(404)
  })

  it('GET a json response with products', () => {
    expect(res.status).toBe(200)
    expect(res.body).toHaveProperty('data')
    expect(res.headers['content-type']).toMatch(/json/)

    expect(res.body).not.toHaveProperty('errors')
  })
})

describe('POST /api/v1/products', () => {
  it('Should display validation errors', async () => {
    const res = await request(server).post('/api/v1/products').send({})

    expect(res.status).toEqual(400)
    expect(res.body).toHaveProperty('errors')
    expect(res.body.errors).toHaveLength(4)

    expect(res.status).not.toEqual(404)
    expect(res.body.errors).not.toHaveLength(2)
  })

  it('Should validate that price is greater than 0', async () => {
    const res = await request(server).post('/api/v1/products').send({
      name: 'Fuente de poder - Testing',
      price: 0,
    })

    expect(res.status).toEqual(400)
    expect(res.body).toHaveProperty('errors')
    expect(res.body.errors).toHaveLength(1)

    expect(res.status).not.toEqual(404)
    expect(res.body.errors).not.toHaveLength(2)
  })

  it('Should validate that price is a number and greater than 0', async () => {
    const res = await request(server).post('/api/v1/products').send({
      name: 'Fuente de poder - Testing',
      price: 'test',
    })

    expect(res.status).toEqual(400)
    expect(res.body).toHaveProperty('errors')
    expect(res.body.errors).toHaveLength(2)

    expect(res.status).not.toEqual(404)
    expect(res.body.errors).not.toHaveLength(3)
  })

  it('Should create a product', async () => {
    const res = await request(server).post('/api/v1/products').send({
      name: 'Fuente de poder - Testing',
      price: 10000,
    })

    expect(res.status).toEqual(201)
    expect(res.body).toHaveProperty('data')

    expect(res.status).not.toEqual(404)
    expect(res.body).not.toHaveProperty('errors')
  })
})

describe('GET /api/v1/products/:id', () => {
  it('Should return a 404 response for a non-existent product', async () => {
    const productId = 2000
    const res = await request(server).get(`/api/v1/products/${productId}`)

    expect(res.status).toBe(404)
    expect(res.body).toHaveProperty('error')
    expect(res.body.error).toBe('Producto no encontrado')
  })

  it('Should check a valid URL ID', async () => {
    const res = await request(server).get('/api/v1/products/not-valid-url')

    expect(res.status).toBe(400)
    expect(res.body).toHaveProperty('errors')
    expect(res.body.errors).toHaveLength(1)
    expect(res.body.errors[0].msg).toBe('ID no válido')
  })

  it('Should return a product', async () => {
    const res = await request(server).get('/api/v1/products/1')

    expect(res.status).toBe(200)
    expect(res.body).toHaveProperty('data')

    expect(res.body).not.toHaveProperty('errors')
  })
})

describe('PUT /api/v1/products/:id', () => {
  it('Should check a valid URL ID', async () => {
    const res = await request(server)
      .put('/api/v1/products/not-valid-url')
      .send({
        name: 'Fuente de poder - Testing 2',
        price: 1,
        availability: true,
      })

    expect(res.status).toBe(400)
    expect(res.body).toHaveProperty('errors')
    expect(res.body.errors).toHaveLength(1)
    expect(res.body.errors[0].msg).toBe('ID no válido')
  })

  it('Should display validation error messages when updating a product', async () => {
    const res = await request(server).put('/api/v1/products/1').send({})

    expect(res.status).toBe(400)
    expect(res.body).toHaveProperty('errors')
    expect(res.body.errors).toBeTruthy()
    expect(res.body.errors).toHaveLength(5)

    expect(res.status).not.toBe(200)
    expect(res.body).not.toHaveProperty('data')
  })

  it('Should validate that the price is greater than 0', async () => {
    const res = await request(server).put('/api/v1/products/1').send({
      name: 'Fuente de poder - Testing 2',
      price: 0,
      availability: true,
    })

    expect(res.status).toBe(400)
    expect(res.body).toHaveProperty('errors')
    expect(res.body.errors).toBeTruthy()
    expect(res.body.errors).toHaveLength(1)
    expect(res.body.errors[0].msg).toBe('El precio debe ser mayor a cero')

    expect(res.status).not.toBe(200)
    expect(res.body).not.toHaveProperty('data')
  })

  it('Should return a 404 response for a non-existent product', async () => {
    const productId = 2000
    const res = await request(server)
      .put(`/api/v1/products/${productId}`)
      .send({
        name: 'Fuente de poder - Testing 2',
        price: 1,
        availability: true,
      })

    expect(res.status).toBe(404)
    expect(res.body.error).toBe('Producto no encontrado')

    expect(res.status).not.toBe(200)
    expect(res.body).not.toHaveProperty('data')
  })

  it('Should update an existing product with valid data', async () => {
    const res = await request(server).put('/api/v1/products/1').send({
      name: 'Fuente de poder - Testing 2',
      price: 20000,
      availability: true,
    })

    expect(res.status).toBe(200)
    expect(res.body).toHaveProperty('data')

    expect(res.status).not.toBe(400)
    expect(res.body).not.toHaveProperty('errors')
  })
})

describe('PATCH /api/v1/products:id', () => {
  it('Should return a 404 response for a non-existent product', async () => {
    const productId = 2000
    const res = await request(server).patch(`/api/v1/products/${productId}`)

    expect(res.status).toBe(404)
    expect(res.body.error).toBe('Producto no encontrado')

    expect(res.status).not.toBe(200)
    expect(res.body).not.toHaveProperty('data')
  })

  it('Should update the product availability', async () => {
    const res = await request(server).patch('/api/v1/products/1')

    expect(res.status).toBe(200)
    expect(res.body).toHaveProperty('data')
    expect(res.body.data.availability).toBe(false)

    expect(res.status).not.toBe(400)
    expect(res.body).not.toHaveProperty('errors')
  })
})

describe('DELETE /api/v1/products/:id', () => {
  it('Should check a valid ID', async () => {
    const res = await request(server).delete('/api/v1/products/not-valid-id')

    expect(res.status).toBe(400)
    expect(res.body).toHaveProperty('errors')
    expect(res.body.errors[0].msg).toBe('ID no válido')

    expect(res.status).not.toBe(200)
  })

  it('Should return a 404 response for a non-existent product', async () => {
    const productId = 2000
    const res = await request(server).delete(`/api/v1/products/${productId}`)

    expect(res.status).toBe(404)
    expect(res.body).toHaveProperty('error')
    expect(res.body.error).toBe('Producto no encontrado')

    expect(res.status).not.toBe(200)
  })

  it('Should deleted a product', async () => {
    const res = await request(server).delete('/api/v1/products/1')

    expect(res.status).toBe(200)
    expect(res.body).toHaveProperty('data')
    expect(res.body.data).toBe('Producto eliminado')

    expect(res.status).not.toBe(400)
    expect(res.status).not.toBe(404)
  })
})
