import swaggerJsdoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Sonik Portal API",
      version: "1.0.0",
      description: "API documentation for the Sonik routes",
    },
    auth: {},
    servers: [
      {
        url: "http://localhost:3000/api/v1",
        description: "Development server",
      },
    ],
    components: {
      securitySchemes: {
        accessToken: {
          type: "apiKey",
          in: "cookie",
          name: "accessToken",
          description: "Access Token Cookie",
        },
        refreshToken: {
          type: "apiKey",
          in: "cookie",
          name: "refreshToken",
          description: "Refresh Token Cookie",
        },
      },
    },
    security: [
      {
        accessToken: [],
        refreshToken: [],
      },
    ],
  },
  apis: ["./src/docs/*.yaml"],
};

const specs = swaggerJsdoc(options);

export default {
  specs,
  swaggerUi,
};
