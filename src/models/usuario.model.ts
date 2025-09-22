import { Schema, model, Document, Types } from "mongoose";

export interface IUsuario extends Document {
  nome: string;
  idade: number;
  renda: number;
  objetivo: string;
  perfil_id: Types.ObjectId;
}

const UsuarioSchema = new Schema<IUsuario>({
  nome: { type: String, required: true },
  idade: { type: Number, required: true },
  renda: { type: Number, required: true },
  objetivo: { type: String, required: true },
  perfil_id: { type: Schema.Types.ObjectId, ref: "Perfil" }
});

export const Usuario = model<IUsuario>("Usuario", UsuarioSchema);
