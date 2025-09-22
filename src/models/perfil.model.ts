import { Schema, model, Document } from "mongoose";

// manipular os dados
export interface IPerfil extends Document {
  tipo: string;
  descricao: string;
}

// criar a estrutura do banco de dados
const PerfilSchema = new Schema<IPerfil>({
  tipo: { type: String, required: true },
  descricao: { type: String, required: true }
});

export const Perfil = model<IPerfil>("Perfil", PerfilSchema);
