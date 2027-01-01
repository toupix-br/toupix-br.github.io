# Chefões em 3D
Modelos do Zeus e da Medusa feitos por código no Blender (`pip install bpy numpy scipy scikit-image pillow`).
- `kit.py`: formas, materiais, luz e câmera. `zeus.py` e `medusa.py`: os modelos.
- `python roda.py zeus loop q 620 16 12 0 12`: gera os 12 quadros na pasta `q` (modo `gira` mostra o modelo por outros ângulos).
- `python folha.py q img/3d`: junta os quadros em `img/3d/<id>.webp` e atualiza a posição dos olhos no `masmorra-3d.js`.

Os caminhos `/tmp/w/m3` e `/home/user/...` no começo dos arquivos são da máquina onde foram feitos: troque pelos seus.
