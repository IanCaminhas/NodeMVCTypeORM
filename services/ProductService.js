const AppDataSource = require("../db/dataSource");
const Product = require("../models/Product");

class ProductService {
  constructor() {
    this.productRepo = AppDataSource.getRepository(Product);
  }

  async create(data) {
    const novoProduto = this.productRepo.create({
      nome: data.nome,
      estoque: parseInt(data.estoque),
      descricao: data.descricao,
    });

    return await this.productRepo.save(novoProduto);
  }
}

module.exports = ProductService;
