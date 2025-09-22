import { Historico, IHistorico } from "../models/historico.model";

export class HistoricoRepository {
  async create(historico: Partial<IHistorico>) {
    return await Historico.create(historico);
  }

  async findAll() {
    return await Historico.find();
  }

  async findById(id: string) {
    return await Historico.findById(id);
  }

  async update(id: string, historico: Partial<IHistorico>) {
    return await Historico.findByIdAndUpdate(id, historico, { new: true });
  }

  async delete(id: string) {
    return await Historico.findByIdAndDelete(id);
  } 
}
