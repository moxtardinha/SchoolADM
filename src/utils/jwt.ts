import { SignJWT, jwtVerify } from "jose";
import { randomUUID } from "node:crypto";

export type Cargo = "diretor" | "professor";

const segredo = process.env.JWTSECRET;
if (!segredo || segredo.length < 32) {
  throw new Error("JWTSECRET ausente ou com menos de 32 caracteres");
}
const SECRET = new TextEncoder().encode(segredo);

export async function gerarToken(id: number, cargo: Cargo) {
  return await new SignJWT({ cargo })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(String(id))
    .setJti(randomUUID())
    .setIssuedAt()
    .setExpirationTime("2h")
    .sign(SECRET);
}

export async function verificarToken(token: string) {
  const { payload } = await jwtVerify(token, SECRET, { algorithms: ["HS256"] });
  const id = Number(payload.sub);
  const cargo = payload.cargo;
  if (!Number.isInteger(id) || id <= 0 || (cargo !== "diretor" && cargo !== "professor")) {
    throw new Error("Token inválido");
  }
  return { id, cargo: cargo as Cargo };
}