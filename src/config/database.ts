import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Carrega o .env
dotenv.config({ path: '../.env' }); // ../ porque estamos em src/config/

export const connectDatabase = async () => {
  try {
    const uri = process.env.MONGO_URI;
    if (!uri) throw new Error('A variável MONGO_URI não está definida no .env');
    
    await mongoose.connect(uri);
    console.log('✅ MongoDB conectado!');
  } catch (error) {
    console.error('❌ Erro ao conectar ao MongoDB:', error);
    process.exit(1); // encerra o app se não conectar
  }
};
