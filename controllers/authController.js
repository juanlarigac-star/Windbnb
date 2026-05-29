const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

// Simulación de usuarios
const users = [
  {
    id: 1,
    email: "admin@windbnb.com",
    password: "$2a$10$Q7Qx0xM4V8xq..."
  }
];

// REGISTRO
const register = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validar campos obligatorios
    if (!email || !password) {
      return res.status(400).json({
        ok: false,
        message: "Email y contraseña son obligatorios"
      });
    }

    // Validar longitud mínima de contraseña
    if (password.length < 8) {
      return res.status(400).json({
        ok: false,
        message: "La contraseña debe tener mínimo 8 caracteres"
      });
    }

    // Validar correo duplicado
    const existingUser = users.find(
      user => user.email.toLowerCase() === email.toLowerCase()
    );

    if (existingUser) {
      return res.status(409).json({
        ok: false,
        message: "El correo ya está registrado"
      });
    }

    // Encriptar contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Crear usuario
    const newUser = {
      id: users.length + 1,
      email,
      password: hashedPassword
    };

    users.push(newUser);

    return res.status(201).json({
      ok: true,
      message: "Usuario registrado correctamente"
    });

  } catch (error) {
    return res.status(500).json({
      ok: false,
      message: "Error del servidor"
    });
  }
};

// LOGIN
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = users.find(u => u.email === email);

    if (!user) {
      return res.status(401).json({
        ok: false,
        message: "Credenciales inválidas"
      });
    }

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
  register,
  login
};