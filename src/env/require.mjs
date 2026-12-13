export default function requireEnv(name, env = process.env) {
  const value = env[name];
  if (!value) throw new Error(`Missing ${name}`);
  return value;
}
