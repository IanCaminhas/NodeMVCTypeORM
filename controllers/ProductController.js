const ProductService = require('../services/ProductService');
const ProductValidator = require('../helpers/ProductValidator');

class ProductController {
  constructor() {
    this.productService = new ProductService();
    this.validator = new ProductValidator();
  }

  formProduct(req, res) {
    res.render('Products/add', { errorsList: [] });
  }

  async save(req, res) {
    const { nome, estoque, descricao } = req.body;
    const errorsList = await this.validator.validate({
      nome,
      estoque,
      descricao,
    });

    if (errorsList.length > 0) {
      return res.status(400).render('Products/add', { errorsList });
    }

    try {
      await this.productService.create({ nome, estoque, descricao });
      res.render('/products/add');
    } catch (err) {
      console.error(err);
      res.status(500).send('Erro ao salvar produto.');
    }
  }
}

module.exports = new ProductController();
