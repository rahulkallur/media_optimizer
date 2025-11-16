import { Sequelize } from "sequelize";

const sequelize = new Sequelize(
  process.env.DB_NAME as string,
  process.env.DB_USER as string,
  process.env.DB_PASSWORD as string,
  {
    dialect: (process.env.DB_TYPE as any) || "postgres",
    host: (process.env.DB_HOST as string) || "localhost",
    logging: false,
    dialectOptions: {
      insecureAuth: true,
    },
    define: {
      timestamps: false,
    },
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  }
);

// DB Connection
try {
  await sequelize.authenticate();
  console.log("Database connected successfully.");
} catch (error) {
  console.error("Unable to connect to the database:", error);
}

const models = {};

// Sync Models
try {
  await sequelize.sync({ alter: true });
  console.log("All models were synchronized successfully.");
} catch (error) {
  console.error("Error syncing database models:", error);
}

export { sequelize };
