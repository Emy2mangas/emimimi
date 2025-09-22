import { Usuario, IUsuario } from "../models/usuario.model";

export class UsuarioRepository {
  async create(usuario: Partial<IUsuario>) {
    return await Usuario.create(usuario);
  }

  async findAll() {
    return await Usuario.find().populate("perfil_id");
  }

  async findById(id: string) {
    return await Usuario.findById(id).populate("perfil_id");
  }

  async update(id: string, usuario: Partial<IUsuario>) {
    return await Usuario.findByIdAndUpdate(id, usuario, { new: true });
  }

  async delete(id: string) {
    return await Usuario.findByIdAndDelete(id);
  }
}
