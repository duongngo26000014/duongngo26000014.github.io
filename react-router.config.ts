import type { Config } from "@react-router/dev/config";

export default {
  // GitHub Pages hosts static files, so use SPA mode
  ssr: false,
} satisfies Config;
