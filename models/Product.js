const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Product",
  tableName: "products",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    nome: {
      type: "varchar",
      nullable: false,
    },
    estoque: {
      type: "int",
      nullable: false,
    },
    descricao: {
      type: "text",
      nullable: false,
    },
  },
});
