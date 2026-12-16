import 'dotenv/config';

function required(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Environment variable ${name} is required`);
  }

  return value;
}

export const env = {
  port: Number(process.env.PORT ?? 3000),
  metaVerifyToken: required('META_VERIFY_TOKEN'),
};
