import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base:'./' → 정적 호스팅/파일 열기 호환 (상대 경로 빌드)
export default defineConfig({
  plugins: [react()],
  base: "./",
});
