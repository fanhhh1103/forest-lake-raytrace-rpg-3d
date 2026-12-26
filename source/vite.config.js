export default {
  base: './', // the build also runs from a folder
  optimizeDeps: { include: ['three', 'three/addons/utils/BufferGeometryUtils.js'] },
  resolve: { dedupe: ['three'] },
  worker: { format: 'es' },
  build: { target: 'esnext', assetsInlineLimit: 0 },
  assetsInclude: ['**/*.glb'],
}
