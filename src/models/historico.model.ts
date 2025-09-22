import { Schema, model, Document, Types } from "mongoose";

export interface IHistorico extends Document {
  usuario: {
    _id: Types.ObjectId;
    nome: string;
    idade: number;
    renda: number;
  };
  perfil: {
    _id: Types.ObjectId;
    tipo: string;
    descricao: string;
  };
  conteudo_gerado: string;
  data_consulta: Date;
}

const HistoricoSchema = new Schema<IHistorico>({
  usuario: {
    _id: { type: Schema.Types.ObjectId, required: true },
    nome: String,
    idade: Number,
    renda: Number
  },
  perfil: {
    _id: { type: Schema.Types.ObjectId, required: true },
    tipo: String,
    descricao: String
  },
  conteudo_gerado: String,
  data_consulta: { type: Date, default: Date.now }
});

export const Historico = model<IHistorico>("Historico", HistoricoSchema);
