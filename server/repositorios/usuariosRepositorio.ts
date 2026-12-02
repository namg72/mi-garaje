import { CrearUsuarioDatos } from "@/features/auth/types/LoginDatos";
import { UsuarioModelo } from "../models";

export const buscarUsuarioPorNombre = async (
  nombre: string,
): Promise<UsuarioModelo | null> => {
  return UsuarioModelo.findOne({ where: { name: nombre } });
};

export const agregarUsuario = async (
  usuario: CrearUsuarioDatos,
): Promise<UsuarioModelo> => {
  const nuevoUsuario = UsuarioModelo.create({
    name: usuario.name,
    email: usuario.email,
    password: usuario.password,
  });

  return nuevoUsuario;
};

export const eliminarUsuario = async (usuarioId: number): Promise<number> => {
  return await UsuarioModelo.destroy({ where: { id: usuarioId } });
};
