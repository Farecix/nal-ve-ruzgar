import {defineConfig} from 'vite';import react from '@vitejs/plugin-react';import {viteSingleFile} from 'vite-plugin-singlefile';
export default defineConfig({base:'./',plugins:[react(),viteSingleFile()],build:{assetsInlineLimit:1e8,chunkSizeWarningLimit:5000},assetsInclude:['**/*.glb']});
