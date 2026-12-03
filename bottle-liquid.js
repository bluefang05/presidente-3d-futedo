// Recorte en coordenadas de mundo, procedente del visor de líquidos de ron.
function createBeerLiquid(THREE, innerShell) {
    const liquidUniforms = {
      uLiquidNormal: { value: new THREE.Vector3(0,1,0) },
      uLiquidOffset: { value: 0 },
      uMeniscusColor: { value: new THREE.Color(0xfbb439).convertSRGBToLinear() }
    };
    const liquidMaterial = new THREE.MeshStandardMaterial({
      color:new THREE.Color(0xc3780b).convertSRGBToLinear(),
      envMapIntensity:.25,roughness:.24,metalness:0,
      side:THREE.DoubleSide,depthWrite:true
    });
    liquidMaterial.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms,liquidUniforms);
      shader.vertexShader = 'varying vec3 vLiquidWorld;\n' + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\nvLiquidWorld = (modelMatrix * vec4(transformed,1.0)).xyz;');
      shader.fragmentShader = `
        varying vec3 vLiquidWorld;
        uniform vec3 uLiquidNormal;
        uniform float uLiquidOffset;
        uniform vec3 uMeniscusColor;
      ` + shader.fragmentShader;
      shader.fragmentShader = shader.fragmentShader.replace('#include <clipping_planes_fragment>', `
        #include <clipping_planes_fragment>
        if(dot(vLiquidWorld,uLiquidNormal)>uLiquidOffset) discard;
      `);
      shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', `
        #include <color_fragment>
        if(!gl_FrontFacing) diffuseColor.rgb = uMeniscusColor;
      `);
      shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', `
        #include <emissivemap_fragment>
        if(!gl_FrontFacing) totalEmissiveRadiance += uMeniscusColor * 0.3;
      `);
    };
    liquidMaterial.customProgramCacheKey = () => 'world-liquid-double-sided-v1';
    const liquidMesh=new THREE.Mesh(innerShell,liquidMaterial);
    return { mesh: liquidMesh, uniforms: liquidUniforms };
}
