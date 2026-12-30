import type { NextConfig } from "next";

const site = "https://lucasreydman.com";

/*
  The site moved from .xyz to .com on 2026-12-30. Every other address the
  project answers on sends each page to the same page on .com. Preview
  deployments have their own hostnames and are left alone.
*/
const otherHosts = [
  "lucasreydman.xyz",
  "www.lucasreydman.xyz",
  "www.lucasreydman.com",
  "lucasreydman-xyz.vercel.app",
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...otherHosts.flatMap((host) => {
        const has = [{ type: "host" as const, value: host.replaceAll(".", "\\.") }];
        return [
          /* Straight to the new name, so an old link takes one hop and not two. */
          { source: "/work/bvp", has, destination: `${site}/work/hitlist`, permanent: true },
          { source: "/:path*", has, destination: `${site}/:path*`, permanent: true },
        ];
      }),
      /* MLB BvP was renamed Hitlist on 2026-11-11. Links to its old page still land. */
      { source: "/work/bvp", destination: "/work/hitlist", permanent: true },
    ];
  },
};

export default nextConfig;
