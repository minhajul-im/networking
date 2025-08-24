import bcrypt from "bcrypt";

export const hashPassword = async (password: string) => {
  const result = await bcrypt.hash(password, 10);

  return result;
};

export const comparePassword = async (newPass: string, prevPass: string) => {
  const result = await bcrypt.compare(newPass, prevPass);

  return result;
};
