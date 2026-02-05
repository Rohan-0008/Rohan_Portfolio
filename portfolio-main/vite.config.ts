import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const certsDir = path.resolve(__dirname, "certs");
  const certName = process.env.DEV_CERT_NAME || "10.224.72.241";
  const certFile = path.join(certsDir, `${certName}.pem`);
  const keyFile = path.join(certsDir, `${certName}-key.pem`);

  let https: false | { cert: Buffer; key: Buffer } = false;
  try {
    if (fs.existsSync(certFile) && fs.existsSync(keyFile)) {
      https = {
        cert: fs.readFileSync(certFile),
        key: fs.readFileSync(keyFile),
      };
      // log to console only in dev mode
      if (mode === "development") {
        // eslint-disable-next-line no-console
        console.log(`Using HTTPS with certs from ${certsDir}`);
      }
    }
  } catch (e) {
    // ignore and fall back to HTTP
  }

  return {
    server: {
      host: "0.0.0.0",
      port: 8080,
      https: https || undefined,
      hmr: {
        overlay: false,
      },
    },
    plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
