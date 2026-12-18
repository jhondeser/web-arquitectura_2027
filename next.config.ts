import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Raíz fija: evita que Next use un package-lock.json de una carpeta superior
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
