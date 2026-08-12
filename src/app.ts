import express from 'express';
import swaggerUi from 'swagger-ui-express';
import { envConfig } from './config/env';
import { authRouter } from './routes/auth.routes';
import { swaggerSpec } from './swagger';
import './routes/swagger.docs';

const app = express();

app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'express-typescript-jwt-auth',
  });
});

app.use('/api/auth', authRouter);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const port = envConfig.PORT;

app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
  console.log(`Swagger UI on http://localhost:${port}/api-docs`);
});

export default app;
