import { bundle } from "@remotion/bundler";
import path from "path";

async function bundleRemotion() {
  const bundleLocation = await bundle({
    entryPoint: path.resolve(process.cwd(), "remotion/index.ts"),
    webpackOverride: (config) => config,
    publicDir: path.resolve(process.cwd(), "public"),
  });

  console.log("Remotion bundled to:", bundleLocation);
  return bundleLocation;
}

if (require.main === module) {
  bundleRemotion().catch(console.error);
}

export { bundleRemotion };

