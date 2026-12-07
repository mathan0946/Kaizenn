import { BODY_MESH } from './bodyMesh.generated';

export type DecodedPart = {
  name: string;
  positions: Float32Array;
  normals: Float32Array;
  indices: Uint16Array | Uint32Array;
};

/** Unpacks assets/models/body.bin (uint16-quantised positions, int8 normals, per-part index buffers). */
export function decodeBody(data: ArrayBuffer): DecodedPart[] {
  const { min, max } = BODY_MESH;
  const span = [max[0] - min[0], max[1] - min[1], max[2] - min[2]];
  return BODY_MESH.parts.map((p) => {
    const n = p.vertexCount * 3;
    const q = new Uint16Array(data, p.pos, n);
    const positions = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const k = i % 3;
      positions[i] = min[k] + (q[i] / 65535) * span[k];
    }
    const nq = new Int8Array(data, p.nrm, n);
    const normals = new Float32Array(n);
    for (let i = 0; i < n; i++) normals[i] = nq[i] / 127;
    const indices = p.wide ? new Uint32Array(data, p.idx, p.indexCount) : new Uint16Array(data, p.idx, p.indexCount);
    return { name: p.name, positions, normals, indices };
  });
}
