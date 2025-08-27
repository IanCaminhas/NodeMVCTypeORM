const yup = require("yup");

class ProductValidator {
  constructor() {
    this.schema = yup.object().shape({
      nome: yup.string().required("O nome é obrigatório"),
      estoque: yup
        .number()
        .typeError("O estoque deve ser um número")
        .integer("O estoque deve ser um número inteiro")
        .required("O estoque é obrigatório"),
      descricao: yup.string().required("A descrição é obrigatória"),
    });
  }

  async validate({ nome, estoque, descricao }) {
    try {
      await this.schema.validate(
        { nome, estoque, descricao },
        { abortEarly: false }
      );
      return []; // nenhum erro
    } catch (err) {
      if (err.name === "ValidationError") {
        return err.errors; // array de mensagens
      } else {
        throw err; // erro inesperado
      }
    }
  }
}

module.exports = ProductValidator;
