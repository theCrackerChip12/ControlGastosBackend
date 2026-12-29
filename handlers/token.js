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
  const cookieName = process.env.COOKIE_NAME || "inicio_sesion";
  const token = req.cookies?.[cookieName];
  if (!token) return res.status(401).json({ mensaje: "No autenticado." });
  try {
    const payload = jwt.verify(token, process.env.JWT_SIGN);
    req.user = payload;
    return next();
  } catch (e) {
    res.clearCookie(cookieName, {
      httpOnly: true,
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      secure: process.env.NODE_ENV === "production",
    });
    return res.status(401).json({ mensaje: "Sesión inválida o expirada." });
  }
};