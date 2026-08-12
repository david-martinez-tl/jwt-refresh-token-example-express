/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     summary: Autentica un usuario
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginRequest'
 *     responses:
 *       200:
 *         description: Access token y refresh token generados
 *       400:
 *         description: Datos incompletos
 *       401:
 *         description: Credenciales inválidas
 *
 * /api/auth/refresh:
 *   post:
 *     summary: Genera un nuevo access token utilizando un refresh token
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [refreshToken]
 *             properties:
 *               refreshToken:
 *                 type: string
 *     responses:
 *       200:
 *         description: Nuevos tokens generados
 *       401:
 *         description: Refresh token inválido o expirado
 *
 * /api/auth/validate:
 *   post:
 *     summary: Valida firma y vigencia de un access token
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [token]
 *             properties:
 *               token:
 *                 type: string
 *     responses:
 *       200:
 *         description: Token válido
 *       401:
 *         description: Token inválido o expirado
 *
 * /api/auth/me:
 *   get:
 *     summary: Endpoint protegido para probar el middleware
 *     tags: [Authentication]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Usuario autenticado
 *       401:
 *         description: Token faltante, inválido o expirado
 */
export {};
