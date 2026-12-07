import express from 'express';
import swaggerUi from 'swagger-ui-express';
import swaggerSpec from './config/swagger.js';

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended: true}));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

/**
 * @openapi
 * /:
 *   get:
 *     summary: Verifica se o servidor está funcionando
 *     tags: [Status]
 *     responses:
 *       200:
 *         description: Servidor funcionando
 */
app.get('/', (req, res) => {
    res.json({
        mensagem: 'Servidor funcionando!'
    });
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
})