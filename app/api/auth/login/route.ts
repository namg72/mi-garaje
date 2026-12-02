import { autenticarUsuario } from "@/server/services/usuariosService";
import { z } from "zod";

const loginSchema = z.object({
  name: z.string().trim().min(1, "El usuario es obligatorio"),
  password: z.string().min(1, "La contraseña es obligatoria"),
});

export const POST = async (request: Request) => {
  let datos: unknown;

  try {
    datos = await request.json();
  } catch {
    return Response.json(
      { mensaje: "El cuerpo debe contener un JSON válido" },
      { status: 400 },
    );
  }

  const resultado = loginSchema.safeParse(datos);

  if (!resultado.success) {
    return Response.json(
      {
        mensaje: "Los datos del login no son válidos",
        errores: resultado.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  try {
    const usuario = await autenticarUsuario(resultado.data);

    if (!usuario) {
      return Response.json(
        { mensaje: "Usuario o contraseña incorrectos" },
        { status: 401 },
      );
    }

    // La persistencia del login mediante sesión se añadirá en el siguiente paso.
    return Response.json(
      {
        mensaje: "Credenciales correctas",
        usuario: { id: usuario.id, name: usuario.name },
      },
      { status: 200, headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Error al iniciar sesión:", error instanceof Error ? error.name : "Error desconocido");

    return Response.json(
      { mensaje: "No se ha podido iniciar sesión" },
      { status: 500 },
    );
  }
};
