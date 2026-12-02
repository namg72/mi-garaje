import {
  agregarUsuario,
  buscarUsuarioPorNombre,
  eliminarUsuario,
} from "../repositorios/usuariosRepositorio";
import { LoginDatos, RegistroDatos } from "@/features/auth/types/LoginDatos";
import { UsuarioModelo } from "../models";
import bcrypt from "bcryptjs";

export const obtenerUsuario = async (
  usuario: LoginDatos,
): Promise<UsuarioModelo | null> => {
  return await buscarUsuarioPorNombre(usuario.name);
};

export const autenticarUsuario = async (
  credenciales: LoginDatos,
): Promise<UsuarioModelo | null> => {
  const usuario = await obtenerUsuario(credenciales);

  if (!usuario) return null;

  const passwordCorrecta = await bcrypt.compare(
    credenciales.password,
    usuario.password,
  );

  return passwordCorrecta ? usuario : null;
};

export const crearUsuario = async (
  usuario: RegistroDatos,
): Promise<UsuarioModelo> => {
  const hashPassword = await bcrypt.hash(usuario.password, 12);

  return agregarUsuario({
    name: usuario.name,
    email: usuario.email.trim().toLowerCase(),
    password: hashPassword,
  });
};

export const borrarUsuario = async (idUsuario: number): Promise<number> => {
  return eliminarUsuario(idUsuario);
};
