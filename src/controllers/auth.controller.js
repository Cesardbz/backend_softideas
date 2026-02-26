const pool = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const SECRET = process.env.JWT_SECRET;

// ================= LOGIN =================
exports.login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await pool.query(
      "SELECT * FROM usuarios WHERE email = $1",
      [email]
    );

    if (user.rows.length === 0) {
      return res.status(400).json({ msg: "Usuario no encontrado" });
    }

    const usuario = user.rows[0];

    const valid = await bcrypt.compare(password, usuario.password);

    if (!valid) {
      return res.status(400).json({ msg: "Contraseña incorrecta" });
    }

    const payload = {
      id: usuario.id,
      rol: usuario.rol
    };

    const accessToken = jwt.sign(payload, SECRET, { expiresIn: "15m" });
    const refreshToken = jwt.sign(payload, SECRET, { expiresIn: "7d" });

    // 🔥 FECHA DE EXPIRACIÓN (LO NUEVO)
    const fechaExp = new Date();
    fechaExp.setDate(fechaExp.getDate() + 7);

    // 🔥 GUARDAR EN BD
    await pool.query(
      `INSERT INTO refresh_tokens (usuario_id, token, fecha_expiracion)
       VALUES ($1,$2,$3)`,
      [usuario.id, refreshToken, fechaExp]
    );

    res.json({
      accessToken,
      refreshToken
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Error en login" });
  }
};

// ================= REFRESH TOKEN =================
exports.refresh = async (req, res) => {
  const { refreshToken } = req.body;

  if (!refreshToken) {
    return res.status(401).json({ msg: "No token" });
  }

  try {
    // 🔥 VALIDAR EN BD Y QUE NO ESTÉ EXPIRADO
    const tokenDB = await pool.query(
      `SELECT * FROM refresh_tokens 
       WHERE token = $1 AND fecha_expiracion > NOW()`,
      [refreshToken]
    );

    if (tokenDB.rows.length === 0) {
      return res.status(403).json({ msg: "Token no válido o expirado" });
    }

    const decoded = jwt.verify(refreshToken, SECRET);

    const newAccessToken = jwt.sign(
      { id: decoded.id, rol: decoded.rol },
      SECRET,
      { expiresIn: "15m" }
    );

    res.json({ accessToken: newAccessToken });

  } catch (err) {
    return res.status(403).json({ msg: "Refresh token inválido" });
  }
};