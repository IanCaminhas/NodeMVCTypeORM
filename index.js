const express = require('express');
const path = require('path');
const app = express();

const Product = require('./models/Product');
const ProductController = require('./controllers/ProductController');
const productsRoutes = require('./routes/productsRouter');
const authRoutes = require('./routes/authRoutes');
const AppDataSource = require('./db/dataSource');

// Configurações do EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middlewares
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// 🔥 ESTE middleware precisa vir ANTES das rotas!
app.use((req, res, next) => {
  res.locals.currentUrl = req.path;
  next();
});

// Rotas
app.use('/products', productsRoutes);
app.use('/', authRoutes);

// Inicializa o banco e inicia o servidor
AppDataSource.initialize()
  .then(() => {
    console.log('Conectado ao banco com sucesso!');
    app.listen(3000, () => {
      console.log('Servidor rodando na porta 3000');
    });
  })
  .catch((err) => {
    console.error('Erro ao conectar no banco:', err);
  });
