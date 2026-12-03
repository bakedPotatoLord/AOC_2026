import { fstat } from 'fs';
import { dispMatrix, getInput, numberSum, convertSign, v2, vectorEquals, vec2, abs, max, min, ceil, floor } from '../scripts/helpers/index.ts'
import { create, globals } from 'webgpu';
import fs from "node:fs/promises"
import sharp from 'sharp';



  
// dispMatrix(raw)


// 1. Inject WebGPU enums (like GPUBufferUsage) into the global scope
Object.assign(globalThis, globals);
// WGSL Shader (Fullscreen Quad via Triangle Strip)
const shaderCode = /* wgsl */ `
struct VertexOutput {
  @builtin(position) position: vec4f,
  @location(0) uv: vec2f,
};

@vertex
fn vs_main(@builtin(vertex_index) vertexIndex: u32) -> VertexOutput {
  // 4 vertices forming a fullscreen quad using triangle-strip topology
  var pos = array<vec2f, 4>(
    vec2f(-1.0, -1.0), // Bottom-Left
    vec2f( 1.0, -1.0), // Bottom-Right
    vec2f(-1.0,  1.0), // Top-Left
    vec2f( 1.0,  1.0)  // Top-Right
  );

  var out: VertexOutput;
  let xy = pos[vertexIndex];
  out.position = vec4f(xy, 0.0, 1.0);
  
  // Map clip space [-1, 1] to UV space [0, 1] (flipping Y for standard top-left texture UVs)
  out.uv = vec2f(xy.x * 0.5 + 0.5, 1.0 - (xy.y * 0.5 + 0.5));
  return out;
}

@fragment
fn fs_main(in: VertexOutput) -> @location(0) vec4f {
  // Render a UV gradient (Red = X, Green = Y)
  return vec4f(in.uv.x, in.uv.y, 0.2, 1.0);
}
`;

async function main() {
  const gpu = create([]);
  const adapter = await gpu.requestAdapter();
  const device = await adapter.requestDevice();

  const width = 512;
  const height = 512;
  const format = 'rgba8unorm';

  // 1. Create offscreen render target texture
  const renderTarget = device.createTexture({
    size: [width, height],
    format,
    usage: GPUTextureUsage.RENDER_ATTACHMENT | GPUTextureUsage.COPY_SRC,
  });

  // 2. Create shader module & render pipeline
  const shaderModule = device.createShaderModule({ code: shaderCode });

  const pipeline = device.createRenderPipeline({
    layout: 'auto',
    vertex: {
      module: shaderModule,
      entryPoint: 'vs_main',
    },
    fragment: {
      module: shaderModule,
      entryPoint: 'fs_main',
      targets: [{ format }],
    },
    primitive: {
      topology: 'triangle-strip',
    },
  });

  // 3. Encode and submit the render pass
  const encoder = device.createCommandEncoder();
  const pass = encoder.beginRenderPass({
    colorAttachments: [
      {
        view: renderTarget.createView(),
        clearValue: { r: 0, g: 0, b: 0, a: 1 },
        loadOp: 'clear',
        storeOp: 'store',
      },
    ],
  });

  pass.setPipeline(pipeline);
  pass.draw(4); // Draw 4 vertices for the fullscreen quad
  pass.end();

  // 4. Copy texture to a CPU-readable buffer (optional, to verify/save output)
  const bytesPerRow = width * 4; // Must be a multiple of 256 in WebGPU
  const readbackBuffer = device.createBuffer({
    size: bytesPerRow * height,
    usage: GPUBufferUsage.COPY_DST | GPUBufferUsage.MAP_READ,
  });

  encoder.copyTextureToBuffer(
    { texture: renderTarget },
    { buffer: readbackBuffer, bytesPerRow },
    [width, height]
  );

  device.queue.submit([encoder.finish()]);

  // 5. Read back the pixels into a Uint8Array
  await readbackBuffer.mapAsync(GPUMapMode.READ);
  const pixelData = new Uint8Array(readbackBuffer.getMappedRange());


  await sharp(pixelData, {
    raw: {
      width,
      height,
      channels: 4, // RGBA
    },
  })
    .png()
    .toFile('vis/output3.png');

  readbackBuffer.unmap();

}

main();