# Express + TypeScript + JWT Authentication

Mini proyecto de autenticación backend con:

- Express
- TypeScript
- JWT access token
- Refresh token
- Middleware de autenticación
- Validación de firma JWT
- Swagger/OpenAPI
- Variables de entorno
- Payload mínimo

## 1. Instalar

```bash
npm install
```

## 2. Configurar variables

Copiar `.env.example` como `.env` y cambiar los secretos.

Los secretos deben ser largos, aleatorios y diferentes entre access token y refresh token.

## 3. Ejecutar

Desarrollo:

```bash
npm run dev
```

Build:

```bash
npm run build
npm start
```

## 4. Swagger

Abrir:

http://localhost:3000/api-docs

## Usuario de prueba

```text
email: david@riwi.io
password: Password123!
```

También existe:

```text
email: deivis@riwi.com
password: Password123!
```

## Endpoints

### POST /api/auth/login

Genera accessToken y refreshToken.

### POST /api/auth/refresh

Recibe un refreshToken y genera un nuevo par de tokens.

### POST /api/auth/validate

Recibe un accessToken y comprueba firma, issuer, audience, algoritmo y expiración.

### GET /api/auth/me

Endpoint protegido por `authMiddleware`.

Header:

```text
Authorization: Bearer <accessToken>
```

## Payload

El access token deliberadamente utiliza solamente:

```json
{
  "sub": "1",
  "role": 1,
  "type": "access"
}
```

No se incluyen email, nombre, teléfono, permisos detallados u otra información sensible.

El refresh token contiene únicamente:

```json
{
  "sub": "1",
  "type": "refresh"
}
```

## Nota de producción

La contraseña está en texto plano solamente porque este proyecto es una simulación.

En producción:

1. almacenar contraseñas con Argon2id o bcrypt;
2. validar DTOs;
3. utilizar un repositorio/DB real;
4. implementar rotación y revocación de refresh tokens;
5. almacenar refresh tokens de forma segura;
6. agregar rate limiting al login;
7. auditar intentos de autenticación;
8. utilizar secretos gestionados por un secret manager;
9. no confiar únicamente en datos del JWT para autorización crítica;
10. considerar claves asimétricas RS256/ES256 si existen múltiples servicios consumidores.
