import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  webpack: (config) => {
    config.externals.push({
      'pg-hstore': 'commonjs pg-hstore',
      'pg': 'commonjs pg',
      'sqlite3': 'commonjs sqlite3',
      'tedious': 'commonjs tedious',
      'oracledb': 'commonjs oracledb',
    });
    return config;
  },
};

export default nextConfig;
