const { DataSource } = require("typeorm");

const AppDataSource = new DataSource({
  type: "mysql",
  host: "localhost",
  port: 3306,
  username: "root",
  password: "",
  database: "modelo_com_typeorm",
  synchronize: true, // cuidado: true recria tabelas em cada execução
  logging: false,
  entities: [__dirname + "/../models/*.js"],
});

AppDataSource.initialize()
  .then(() => {
    console.log("Conectamos com sucesso ao banco de dados!");
  })
  .catch((err) => {
    console.error("Erro ao conectar:", err);
  });

module.exports = AppDataSource;
