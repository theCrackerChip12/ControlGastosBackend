import jwt from "jsonwebtoken";

export const getToken = (id, nombre, correo) => {
  const token = jwt.sign(
    {
      sub: id,
      nombre,
      correo,
    },
    process.env.JWT_SIGN,
    {
      expiresIn: "1h",
    },
  );
  return token;
};

export const authToken = (req, res, next) => {
  const token = req.cookies.inicio_sesion;
  if (!token) return res.status(401).json({ mensaje: "No autenticado." });
  try {
    const payload = jwt.verify(token, process.env.JWT_SIGN);
    req.user = payload;
    return next();
  } catch (e) {
    res.clearCookie(process.env.COOKIE_NAME);
    return res.status(401).json({ mensaje: "Sesión inválida o expirada." });
  }
};
