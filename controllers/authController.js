const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// Simulación de usuario
const users = [
  {
    id: 1,
    email: "admin@windbnb.com",
    password: "$2a$10$Q7Qx0xM4V8xq..." // contraseña encriptada
  }
];

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Buscar usuario
    const user = users.find(u => u.email === email);

    if (!user) {
      return res.status(401).json({
        ok: false,
        message: "Credenciales inválidas"
      });
    }

    // Verificar contraseña
    const validPassword = await bcrypt.compare(
      password,
      user.password
    );

    if (!validPassword) {
      return res.status(401).json({
        ok: false,
        message: "Credenciales inválidas"
      });
    }

    // Generar token
    const token = jwt.sign(
      {
        uid: user.id,
        email: user.email
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES
      }
    );

    res.json({
      ok: true,
      token
    });

  } catch (error) {
    res.status(500).json({
      ok: false,
      message: "Error del servidor"
    });
  }
};

module.exports = {
  login
};