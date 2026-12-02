export type LoginDatos = {
  name: string;
  password: string;
};
export type RegistroDatos = {
  name: string;
  email: string;
  repeatEmail?: string;
  password: string;
  repeatPassword?: string;
};

// Datos que recibe el repositorio: password contiene el hash.
export type CrearUsuarioDatos = Pick<RegistroDatos, "name" | "email" | "password">;
