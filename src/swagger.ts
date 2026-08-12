import swaggerJSDoc from 'swagger-jsdoc';

export const swaggerSpec = swaggerJSDoc({
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'Express TypeScript JWT Auth API',
      version: '1.0.0',
      description:
        'Mini proyecto de autenticación con access token JWT, refresh token y middleware.',
    },
    servers: [
      {
        url: 'http://localhost:3000',
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        },
      },
      schemas: {
        LoginRequest: {
          type: 'object',
          required: ['email', 'password'],
          properties: {
            email: {
              type: 'string',
              format: 'email',
              example: 'david@riwi.io',
            },
            password: {
              type: 'string',
              format: 'password',
              example: 'Password123!',
            },
          },
        },
        LoginResponse: {
          type: 'object',
          properties: {
            tokenType: {
              type: 'string',
              example: 'Bearer',
            },
            accessToken: {
              type: 'string',
            },
            refreshToken: {
              type: 'string',
            },
            expiresIn: {
              type: 'string',
              example: '15m',
            },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.ts'],
});
