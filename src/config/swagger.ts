import swaggerJsdoc from 'swagger-jsdoc';

const options: swaggerJsdoc.Options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'DP Estoque API',
            version: '1.0.0',
            description: 'Documentação da API do DP Estoque'
        },
        servers: [
            {
                url: 'http://localhost:3000',
                description: 'Servidor local'
            }
        ]
    },
    apis: ['./src/**/*.ts']
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;