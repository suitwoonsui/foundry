import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Turbopack is not used by this app yet (see README). If it is turned back on,
  // keep this root pinned to the package so it never picks up the parent lockfile.
  turbopack: {
    root: path.resolve(process.cwd()),
  },
  async redirects() {
    return [
      { source: "/paths/residents", destination: "/paths/hearth", permanent: true },
      {
        source: "/titles/pactkeeper-diplomat",
        destination: "/titles/ambassador-diplomat",
        permanent: true,
      },
      {
        source: "/titles/chorus-orator",
        destination: "/titles/maestro-orator",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
