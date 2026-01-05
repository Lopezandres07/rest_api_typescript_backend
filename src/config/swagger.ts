import swaggerJSDoc from 'swagger-jsdoc'
import { SwaggerUiOptions } from 'swagger-ui-express'

const options: swaggerJSDoc.Options = {
  swaggerDefinition: {
    openapi: '3.1.0',
    tags: [
      {
        name: 'Products',
        description: 'API operations related to products',
      },
    ],
    info: {
      title: 'REST API NodeJs / Express / TypeScript',
      version: '1.0.0',
      description: 'API docs for products',
    },
  },
  apis: ['./src/router.ts'],
}

const swaggerSpec = swaggerJSDoc(options)

const swaggerUiOptions: SwaggerUiOptions = {
  customCss: `
    .topbar-wrapper .link {
      content: url('https://codigoconjuan.com/wp-content/themes/cursosjuan/img/logo.svg');
      height: 120px;
      width: auto;
    }
  `,
  customSiteTitle: 'Documentación Rest API Express',
}

export default swaggerSpec
export { swaggerUiOptions }
