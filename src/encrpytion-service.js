import bcrypt from 'bcrypt';
import dotenv from 'dotenv';

dotenv.config();

const salt = bcrypt.genSaltSync(Number(process.env.SALT));

export function createUserID(username) {
  return bcrypt.hashSync(username, salt);
}

export async function checkUsername(username, pass) {
  const match = await bcrypt.compare(username, pass);
  return match;
}