class AuthController {
  constructor() {}

  formLogin(req, res) {
    res.render('auth/login');
  }
}

module.exports = new AuthController();
