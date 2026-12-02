import { UsuarioModelo } from "./usuario";
import { VehiculoModelo } from "./Vehiculo";

UsuarioModelo.hasMany(VehiculoModelo, {
  foreignKey: "usuarioId",
  as: "vehiculos",
  onDelete: "CASCADE",
});

VehiculoModelo.belongsTo(UsuarioModelo, {
  foreignKey: "usuarioId",
  as: "usuario",
  onDelete: "CASCADE",
});
