import { Perfil, IPerfil } from "../models/perfil.model";

export class PerfilRepository {
  async create(perfil: Partial<IPerfil>) {
    return await Perfil.create(perfil);
  }

  async findAll() { 
    return await Perfil.find();
  }

  async findById(id: string) {
    return await Perfil.findById(id);
  }

  async update(id: string, perfil: Partial<IPerfil>) {
    return await Perfil.findByIdAndUpdate(id, perfil, { new: true });
  }

  async delete(id: string) {
    return await Perfil.findByIdAndDelete(id);
  } 
}
