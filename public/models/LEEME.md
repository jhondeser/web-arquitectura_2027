# Modelo 3D de la portada

1. Exporta el modelo a **.glb** (Blender: Archivo → Exportar → glTF 2.0, formato "glTF Binary").
2. Comprímelo para que pese < 5–10 MB:
   npx @gltf-transform/cli optimize iglesia.glb iglesia-opt.glb --compress draco --texture-compress webp
3. Cópialo aquí como `iglesia.glb`.
4. En `src/app/components/three/ChurchScene.tsx` cambia:
   export const MODEL_URL: string | null = '/models/iglesia.glb';

El modelo se centra, se apoya en el suelo y se escala solo (constante TARGET_SIZE).
Si sale girado (p. ej. tumbado), dímelo y ajustamos la rotación inicial.
