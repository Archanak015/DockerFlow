const env = require('../config/env');

const swaggerSpec = {
  openapi: '3.0.3',
  info: {
    title: 'Docker + Jenkins + GitHub Actions CI/CD API',
    version: env.appVersion,
    description:
      'Production-grade Express.js REST API powering an enterprise CI/CD showcase with Docker, Jenkins, GitHub Actions, Nginx, Prometheus, and Grafana.',
    contact: {
      name: 'DevOps Platform Engineering',
      url: 'https://github.com/example/docker-jenkins-github-actions-cicd',
    },
    license: {
      name: 'MIT',
      url: 'https://opensource.org/licenses/MIT',
    },
  },
  servers: [
    {
      url: 'http://localhost',
      description: 'Nginx Reverse Proxy (Docker Compose)',
    },
    {
      url: `http://localhost:${env.port}`,
      description: 'Direct Node.js API Server',
    },
  ],
  tags: [
    { name: 'System', description: 'Service metadata and health endpoints' },
    { name: 'Users', description: 'User CRUD management endpoints' },
    { name: 'Observability', description: 'Prometheus metrics endpoint' },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'Placeholder bearer token schema for future authenticated deployments.',
      },
    },
    schemas: {
      User: {
        type: 'object',
        properties: {
          id: { type: 'string', example: '1' },
          name: { type: 'string', example: 'Aarav Sharma' },
          email: { type: 'string', format: 'email', example: 'aarav.sharma@example.com' },
          role: { type: 'string', enum: ['admin', 'engineer', 'viewer'], example: 'admin' },
          createdAt: { type: 'string', format: 'date-time' },
          updatedAt: { type: 'string', format: 'date-time' },
        },
      },
      CreateUserInput: {
        type: 'object',
        required: ['name', 'email'],
        properties: {
          name: { type: 'string', minLength: 2, maxLength: 80, example: 'Priya Nair' },
          email: { type: 'string', format: 'email', example: 'priya.nair@example.com' },
          role: { type: 'string', enum: ['admin', 'engineer', 'viewer'], default: 'engineer' },
        },
      },
      UpdateUserInput: {
        type: 'object',
        properties: {
          name: { type: 'string', minLength: 2, maxLength: 80, example: 'Priya K. Nair' },
          email: { type: 'string', format: 'email', example: 'priya.k@example.com' },
          role: { type: 'string', enum: ['admin', 'engineer', 'viewer'], example: 'admin' },
        },
      },
      ErrorResponse: {
        type: 'object',
        properties: {
          success: { type: 'boolean', example: false },
          message: { type: 'string', example: 'Validation failed' },
          errors: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                field: { type: 'string', example: 'email' },
                message: { type: 'string', example: 'A valid email address is required' },
              },
            },
          },
          requestId: { type: 'string', example: 'd2f4e1c0-8b9a-4f3b-9e6a-0c1d2e3f4a5b' },
          timestamp: { type: 'string', format: 'date-time' },
        },
      },
    },
  },
  paths: {
    '/': {
      get: {
        tags: ['System'],
        summary: 'API metadata and directory',
        responses: {
          200: {
            description: 'Service information returned successfully',
            content: {
              'application/json': {
                example: {
                  success: true,
                  service: 'docker-jenkins-github-actions-cicd',
                  version: '1.0.0',
                  environment: 'production',
                  message: 'Docker + Jenkins + GitHub Actions CI/CD API is running',
                  endpoints: {
                    health: '/health',
                    users: '/users',
                    metrics: '/metrics',
                    docs: '/api-docs',
                  },
                },
              },
            },
          },
        },
      },
    },
    '/health': {
      get: {
        tags: ['System'],
        summary: 'Liveness and readiness health check',
        responses: {
          200: {
            description: 'Service is healthy and ready to accept traffic',
          },
          503: {
            description: 'Service is draining for graceful shutdown',
          },
        },
      },
    },
    '/metrics': {
      get: {
        tags: ['Observability'],
        summary: 'Prometheus scrape endpoint',
        responses: {
          200: {
            description: 'Prometheus exposition format metrics',
            content: {
              'text/plain': {
                example: 'http_requests_total{method="GET",route="/health",status_code="200"} 42',
              },
            },
          },
        },
      },
    },
    '/users': {
      get: {
        tags: ['Users'],
        summary: 'List all users',
        responses: {
          200: {
            description: 'Users retrieved successfully',
            content: {
              'application/json': {
                example: {
                  success: true,
                  message: 'Users retrieved successfully',
                  data: [
                    {
                      id: '1',
                      name: 'Aarav Sharma',
                      email: 'aarav.sharma@example.com',
                      role: 'admin',
                    },
                  ],
                  meta: { total: 1 },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ['Users'],
        summary: 'Create a new user',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/CreateUserInput' },
            },
          },
        },
        responses: {
          201: { description: 'User created successfully' },
          400: {
            description: 'Validation failed',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
          409: { description: 'Email already exists' },
        },
      },
    },
    '/users/{id}': {
      get: {
        tags: ['Users'],
        summary: 'Get a user by ID',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        ],
        responses: {
          200: { description: 'User retrieved successfully' },
          404: { description: 'User not found' },
        },
      },
      put: {
        tags: ['Users'],
        summary: 'Update an existing user',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/UpdateUserInput' },
            },
          },
        },
        responses: {
          200: { description: 'User updated successfully' },
          400: { description: 'Validation failed' },
          404: { description: 'User not found' },
          409: { description: 'Email already exists' },
        },
      },
      delete: {
        tags: ['Users'],
        summary: 'Delete a user by ID',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        ],
        responses: {
          200: { description: 'User deleted successfully' },
          404: { description: 'User not found' },
        },
      },
    },
  },
};

module.exports = swaggerSpec;
