(() => {
  const capacity = 355;
  const canvas = document.querySelector('#scene');
  const pourButton = document.querySelector('#pour');
  const shakeButton = document.querySelector('#shake');
  const flowSelect = document.querySelector('#flow');
  const status = document.querySelector('#status');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const glassBottom = -1.13;
  const glassTop = -.19;
  const rimRadius = .327;
  const beerRange = .79;
  const unitsPerMillimeter = .005;
  const flows = {
    gentle: { rate: 48, foam: .055 },
    direct: { rate: 92, foam: .45 }
  };
  const state = { beer: capacity, foam: 0, tilt: 0, spill: 0, overflowed: false,
    serving: false, opened: false, shaken: 0, shakeTime: 0 };
  let lastReading = '';
  let view;

  function paintReadings() {
    const bottle = Math.round(state.beer);
    const glass = capacity - bottle;
    const foam = Math.round(state.foam);
    const reading = [bottle, glass, foam].join('/');
    if (reading === lastReading) return;
    lastReading = reading;
    document.querySelector('#bottle-value').textContent = bottle + ' ml';
    document.querySelector('#glass-value').textContent = glass + ' ml';
    document.querySelector('#foam-value').textContent = foam + ' mm';
  }

  function setServing(serving, message) {
    state.serving = serving;
    pourButton.textContent = serving ? 'Detener' : 'Servir';
    pourButton.setAttribute('aria-pressed', String(serving));
    pourButton.disabled = state.beer === 0;
    shakeButton.disabled = state.opened;
    flowSelect.disabled = serving;
    status.textContent = message;
  }

  try {
    view = createScene(window.THREE, canvas, reducedMotion);
  } catch (error) {
    console.warn('Visor 3D no disponible', error);
    canvas.hidden = true;
    document.querySelector('#scene-help').hidden = true;
    document.querySelector('#webgl-note').hidden = false;
    document.querySelector('#bottle-fallback').hidden = false;
  }

  pourButton.addEventListener('click', () => {
    if (state.beer === 0) return;
    if (state.serving) {
      setServing(false, 'Vertido detenido. La espuma baja gradualmente.');
      return;
    }
    state.opened = true;
    state.shakeTime = 0;
    view?.front();
    setServing(true, flowSelect.value === 'gentle'
      ? 'El vaso se inclina para recibir la cerveza por la pared y se endereza al llenarse.'
      : 'El chorro cae en el centro del vaso recto y levanta más espuma.');
  });

  shakeButton.addEventListener('click', () => {
    state.shaken = 1;
    state.shakeTime = 1;
    status.textContent = 'Botella agitada. Al servir se formará más espuma.';
  });

  document.querySelector('#reset').addEventListener('click', () => {
    Object.assign(state, { beer: capacity, foam: 0, tilt: 0, spill: 0, overflowed: false,
      opened: false, shaken: 0, shakeTime: 0 });
    view?.reset();
    setServing(false, 'Botella llena. Elige una velocidad y sirve.');
    paintReadings();
  });

  let lastFrame;
  function frame(time) {
    const delta = lastFrame === undefined ? 0 : Math.min((time - lastFrame) / 1000, .05);
    lastFrame = time;
    state.shakeTime = Math.max(0, state.shakeTime - delta);
    state.shaken *= Math.exp(-delta * .11);
    state.foam *= Math.exp(-delta * .15);
    state.spill *= Math.exp(-delta * 1.65);
    const gentle = flowSelect.value === 'gentle';
    const fill = 1 - state.beer / capacity;
    const tiltTarget = state.serving && gentle ? .70 * Math.min(1, Math.max(0, (.66 - fill) / .46)) : 0;
    state.tilt += (tiltTarget - state.tilt) * (reducedMotion ? 1 : 1 - Math.exp(-8 * delta));
    const canPour = view ? view.move(state, delta, time / 1000) : true;
    if (state.serving && canPour) {
      const flow = flows[flowSelect.value];
      const poured = Math.min(state.beer, flow.rate * delta);
      state.beer -= poured;
      const foam = state.foam + poured * (flow.foam + .3 * state.shaken);
      const beerTop = glassBottom + beerRange * (1 - state.beer / capacity);
      const lowestRim = glassTop - rimRadius * Math.tan(state.tilt);
      const headroom = Math.max(0, (lowestRim - beerTop) * Math.cos(state.tilt) / unitsPerMillimeter);
      state.foam = Math.min(headroom, foam);
      if (foam > headroom) {
        state.spill = Math.min(1, state.spill + (foam - headroom) * .12);
        if (!state.overflowed) status.textContent = 'La espuma llegó al borde y está rebosando.';
        state.overflowed = true;
      }
      if (state.beer === 0) setServing(false, state.overflowed
        ? 'Botella vacía. La espuma rebosó por el borde del vaso.'
        : 'Botella vacía. Reinicia para comparar otro vertido.');
    }
    view?.draw(state, time / 1000);
    paintReadings();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  function createScene(THREE, canvas, reducedMotion) {
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.outputEncoding = THREE.sRGBEncoding;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, .1, 40);
    const ambient = new THREE.HemisphereLight(0xfff4db, 0x365f43, 1.45);
    scene.add(ambient);
    for (const [color, strength, x, y, z] of [
      [0xfff4db, 2.1, -3, 4, 5], [0xc5ffc2, 2.3, 3, 3, -4], [0xffd1a1, .9, 4, 1, 2]
    ]) {
      const light = new THREE.DirectionalLight(color, strength);
      light.position.set(x, y, z);
      scene.add(light);
    }

    const studio = new THREE.Scene();
    studio.background = new THREE.Color(0x49584e);
    for (const [x, y, z, width, height] of [[-3, 1, 2, .8, 5], [3, 2, 1, 1.2, 4], [0, 4, 0, 4, 2]]) {
      const panel = new THREE.Mesh(new THREE.PlaneGeometry(width, height),
        new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }));
      panel.position.set(x, y, z);
      panel.lookAt(0, 0, 0);
      studio.add(panel);
    }
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(studio, .06).texture;
    pmrem.dispose();

    const bottle = new THREE.Group();
    bottle.position.x = -.57;
    scene.add(bottle);
    // Radio de la sección circular, desde el talón hasta la boca.
    const profile = [
      [.32, -1.20], [.39, -1.18], [.425, -1.12], [.43, -1.02], [.43, .05],
      [.419, .16], [.383, .27], [.327, .37], [.267, .47], [.214, .58],
      [.177, .7], [.156, .83], [.145, 1.00], [.146, 1.11], [.17, 1.14],
      [.173, 1.19], [.161, 1.227], [.116, 1.23]
    ];
    const coloredGlass = new THREE.MeshPhysicalMaterial({
      color: 0x169246, transmission: .63, transparent: true, opacity: .82,
      roughness: .12, ior: 1.48, side: THREE.FrontSide, depthWrite: false, clearcoat: 1
    });
    const glassProfile = [[0, -1.20], ...profile, [.116, 1.194]];
    const shell = new THREE.Mesh(lathe(glassProfile), coloredGlass);
    shell.renderOrder = 3;
    bottle.add(shell);

    const cap = new THREE.Mesh(new THREE.CylinderGeometry(.171, .184, .083, 42),
      new THREE.MeshStandardMaterial({ color: 0xe5e4d4, roughness: .39, metalness: .73 }));
    cap.position.y = 1.236;
    bottle.add(cap);
    wrapLabel(bottle, labelArt(false), .435, .86, -.46, 2.38);
    wrapLabel(bottle, labelArt(true), .165, .125, .91, 2.02);

    const inner = [[0, -1.155], ...profile.filter(([, y]) => y > -1.15 && y < 1.14)
      .map(([radius, y]) => [radius - .027, y]), [.108, 1.195], [0, 1.195]];
    const liquid = createBeerLiquid(THREE, lathe(inner));
    bottle.add(liquid.mesh);

    // El mismo muestreo volumétrico del visor de ron adaptado a un perfil circular.
    const samples = [];
    for (let y = -1.15; y < 1.195; y += .062) {
      const upper = inner.findIndex(([, height]) => height > y);
      const [lowRadius, lowY] = inner[upper - 1];
      const [highRadius, highY] = inner[upper];
      const radius = lowRadius + (highRadius - lowRadius) * (y - lowY) / (highY - lowY);
      for (let x = -.4; x <= .4; x += .062) for (let z = -.4; z <= .4; z += .062) {
        if (x * x + z * z < radius * radius) samples.push(new THREE.Vector3(x, y, z));
      }
    }

    const glassX = .65;
    const glassBase = -1.20;
    const cup = new THREE.Group();
    cup.position.x = glassX;
    scene.add(cup);
    const cupGlass = new THREE.Mesh(lathe([
      [0, glassBase], [.24, glassBase], [.274, -1.17], [.343, glassTop],
      [rimRadius, glassTop + .005], [.259, glassBottom], [0, glassBottom]
    ]), new THREE.MeshPhysicalMaterial({
      color: 0xdcefdc, transmission: .92, transparent: true, opacity: .72,
      side: THREE.DoubleSide, roughness: .09, depthWrite: false
    }));
    cupGlass.renderOrder = 3;
    cup.add(cupGlass);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(.333, .009, 8, 64),
      new THREE.MeshStandardMaterial({ color: 0x96b7a5, roughness: .18, metalness: .3 }));
    rim.rotation.x = -Math.PI / 2;
    rim.position.y = glassTop;
    cup.add(rim);

    const amber = new THREE.MeshStandardMaterial({ color: 0xd58a16, roughness: .22 });
    const cream = new THREE.MeshStandardMaterial({ color: 0xffedc5, roughness: .78 });
    const layers = [amber, cream].map(material => {
      const geometry = new THREE.CylinderGeometry(1, 1, 1, 48);
      const mesh = new THREE.Mesh(geometry, material);
      mesh.frustumCulled = false;
      const vertices = geometry.getAttribute('position');
      vertices.setUsage(THREE.DynamicDrawUsage);
      cup.add(mesh);
      return { mesh, vertices, template: vertices.array.slice() };
    });
    const spillGeometry = new THREE.SphereGeometry(1, 12, 8);
    const froth = new THREE.Group();
    const drips = Array.from({ length: 18 }, () => {
      const drop = new THREE.Mesh(spillGeometry, cream);
      froth.add(drop);
      return drop;
    });
    cup.add(froth);
    const stream = new THREE.Mesh(new THREE.CylinderGeometry(.024, .015, 1, 16), amber);
    scene.add(stream);

    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 1.95), shadowMaterial());
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = glassBase - .014;
    scene.add(shadow);

    const gravity = new THREE.Vector3(0, 1, 0);
    const mouth = new THREE.Vector3();
    const entry = new THREE.Vector3();
    const end = new THREE.Vector3();
    const direction = new THREE.Vector3();
    const normal = new THREE.Vector3();
    const previousNormal = new THREE.Vector3();
    const inverse = new THREE.Quaternion();
    const slosh = new THREE.Vector2();
    const velocity = new THREE.Vector2();
    let previousFill = -1;
    let cachedOffset = 0;
    let previousX = 0;
    let previousZ = 0;
    let yaw = -.035;
    let pitch = 0;
    let pointer;
    let streamAligned = false;

    function shapeLayer(layer, bottom, top, slope, flatBottom) {
      const { mesh, vertices, template } = layer;
      mesh.visible = top - bottom > .002;
      if (!mesh.visible) return;
      const taper = (rimRadius - .259) / (glassTop - glassBottom);
      for (let i = 0; i < vertices.count; i++) {
        const [x, side, z] = template.subarray(i * 3, i * 3 + 3);
        const center = side > 0 ? top : bottom;
        const gradient = side < 0 && flatBottom ? 0 : slope;
        // Intersección del plano horizontal con la pared cónica del vaso.
        const radius = (.259 + taper * (center - glassBottom)) / (1 + taper * gradient * x);
        const y = Math.max(glassBottom, center - radius * x * gradient);
        const section = .259 + taper * (y - glassBottom);
        vertices.setXYZ(i, x * section, y, z * section);
      }
      vertices.needsUpdate = true;
      mesh.geometry.computeVertexNormals();
    }

    function resize() {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.position.set(0, .46, Math.max(5.35, 6.25 / camera.aspect));
      camera.lookAt(0, .01, 0);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    }
    new ResizeObserver(resize).observe(canvas);
    resize();

    canvas.addEventListener('pointerdown', event => {
      if (state.serving || event.button !== 0 || pointer) return;
      pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
      canvas.setPointerCapture(event.pointerId);
    });
    canvas.addEventListener('pointermove', event => {
      if (pointer?.id !== event.pointerId || state.serving) return;
      yaw += (event.clientX - pointer.x) * .012;
      if (event.pointerType !== 'touch') pitch = THREE.MathUtils.clamp(pitch + (event.clientY - pointer.y) * .01, -.72, .72);
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    });
    for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      canvas.addEventListener(type, event => {
        if (pointer?.id === event.pointerId) pointer = null;
      });
    }

    canvas.addEventListener('keydown', event => {
      const offsets = { ArrowLeft: [-.22, 0], ArrowRight: [.22, 0], ArrowUp: [0, -.14], ArrowDown: [0, .14] };
      const offset = offsets[event.key];
      if (!Array.isArray(offset) || state.serving) return;
      event.preventDefault();
      yaw += offset[0];
      pitch = THREE.MathUtils.clamp(pitch + offset[1], -.72, .72);
    });

    function front() {
      yaw = 0;
      pitch = 0;
    }

    return {
      front,
      reset() {
        front();
        yaw = -.035;
        slosh.set(0, 0);
        velocity.set(0, 0);
        bottle.rotation.set(0, yaw, 0);
        bottle.position.set(-.57, 0, 0);
        previousX = previousZ = 0;
      },
      move(state, delta, time) {
        const easing = reducedMotion ? 1 : 1 - Math.exp(-5 * delta);
        const shaking = !reducedMotion && state.shakeTime > 0;
        // A medida que baja el nivel se inclina algo más para alcanzar la boca.
        const lean = state.serving ? -1.62 - .53 * (1 - state.beer / capacity) : 0;
        const shakeZ = shaking ? Math.sin(time * 22) * .22 * state.shakeTime : 0;
        const shakeX = shaking ? Math.cos(time * 18) * .14 * state.shakeTime : 0;
        cup.rotation.z = state.tilt;
        cup.position.x = glassX + glassBase * Math.sin(state.tilt);
        cup.position.y = glassBase * (1 - Math.cos(state.tilt)) + .24 * Math.sin(state.tilt);
        cup.updateMatrixWorld(true);
        entry.set(-.25 * Math.min(1, state.tilt / .7), glassTop, 0).applyMatrix4(cup.matrixWorld);
        bottle.rotation.z = THREE.MathUtils.lerp(bottle.rotation.z, lean + shakeZ, easing);
        bottle.rotation.x = THREE.MathUtils.lerp(bottle.rotation.x, pitch + shakeX, easing);
        bottle.rotation.y = THREE.MathUtils.lerp(bottle.rotation.y, yaw, easing);
        bottle.position.y = THREE.MathUtils.lerp(bottle.position.y, state.serving ? .74 : 0, easing);
        bottle.position.x = THREE.MathUtils.lerp(bottle.position.x,
          state.serving ? entry.x + 1.208 * Math.sin(lean) : -.57, easing);
        if (!reducedMotion) {
          velocity.x -= (bottle.rotation.z - previousZ) * 45;
          velocity.y -= (bottle.rotation.x - previousX) * 45;
          velocity.x += (-32 * slosh.x - 4.2 * velocity.x) * delta;
          velocity.y += (-32 * slosh.y - 4.2 * velocity.y) * delta;
          slosh.addScaledVector(velocity, delta).clampLength(0, 1.2);
        }
        previousX = bottle.rotation.x;
        previousZ = bottle.rotation.z;
        bottle.updateMatrixWorld(true);
        mouth.set(0, 1.208, 0).applyMatrix4(bottle.matrixWorld);
        streamAligned = bottle.rotation.z < -1.36 && Math.abs(mouth.x - entry.x) < .15;
        return streamAligned;
      },
      draw(state, time) {
        cap.visible = !state.opened;
        liquid.mesh.visible = state.beer > 0;
        const fill = .89 * state.beer / capacity;
        const worldNormal = liquid.uniforms.uLiquidNormal.value;
        worldNormal.set(slosh.x * .13, 1, slosh.y * .13).normalize();
        normal.copy(worldNormal).applyQuaternion(inverse.copy(bottle.quaternion).invert());
        if (normal.distanceToSquared(previousNormal) > .00004 || Math.abs(fill - previousFill) > .002) {
          const heights = samples.map(sample => sample.dot(normal)).sort((a, b) => a - b);
          cachedOffset = heights[Math.floor(fill * (heights.length - 1))];
          previousNormal.copy(normal);
          previousFill = fill;
        }
        liquid.uniforms.uLiquidOffset.value = cachedOffset + bottle.position.dot(worldNormal);

        const volume = 1 - state.beer / capacity;
        const beerTop = glassBottom + beerRange * volume;
        const foamHeight = state.foam * unitsPerMillimeter / Math.cos(state.tilt);
        const slope = Math.tan(state.tilt);
        shapeLayer(layers[0], glassBottom, beerTop, slope, true);
        shapeLayer(layers[1], beerTop, beerTop + foamHeight, slope, false);
        froth.visible = state.spill > .035;
        if (froth.visible) {
          for (const [i, drop] of drips.entries()) {
            const crest = i < 9;
            const fall = crest ? 0 : (time * 1.45 + i * .29) % 1;
            const angle = Math.PI * (.25 + (i % 9) * .061);
            const radius = .344 + .019 * state.spill - .058 * fall;
            const size = (.035 + (i % 3) * .009) * Math.sqrt(state.spill);
            drop.position.set(radius * Math.cos(angle), glassTop + (crest ? .019 : -.79 * fall), radius * Math.sin(angle));
            drop.scale.set(size, size * (crest ? 1 : 2.55), size);
          }
        }
        stream.visible = state.serving && streamAligned;
        if (stream.visible) {
          const wall = Math.min(1, state.tilt / .7);
          const impact = Math.min(glassTop - .20, Math.max(glassBottom + .04, beerTop + foamHeight));
          end.set(-.29 * wall, THREE.MathUtils.lerp(beerTop + foamHeight * .8, impact, wall), 0)
            .applyMatrix4(cup.matrixWorld);
          direction.subVectors(mouth, end);
          stream.position.copy(end).addScaledVector(direction, .5);
          stream.quaternion.setFromUnitVectors(gravity, direction.clone().normalize());
          const pulse = reducedMotion ? 1 : 1 + Math.sin(time * 42) * .15;
          stream.scale.set(pulse, direction.length(), pulse);
        }
        renderer.render(scene, camera);
      }
    };

    function lathe(profile) {
      return new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), 64);
    }

    function wrapLabel(group, illustration, radius, height, y, arc) {
      const texture = new THREE.CanvasTexture(illustration);
      texture.encoding = THREE.sRGBEncoding;
      texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      const geometry = new THREE.CylinderGeometry(radius, radius, height, 64, 1, true, -arc / 2, arc);
      const label = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({
        map: texture, alphaTest: .48, toneMapped: false
      }));
      label.position.y = y;
      label.renderOrder = 4;
      group.add(label);
    }

    function labelArt(neck) {
      const art = document.createElement('canvas');
      art.width = 1024;
      art.height = neck ? 180 : 680;
      const pen = art.getContext('2d');
      pen.textAlign = 'center';
      if (neck) {
        pen.fillStyle = '#e7edd0';
        pen.fillRect(50, 25, 924, 130);
        pen.fillStyle = '#0c492a';
        pen.font = 'italic bold 83px Georgia';
        pen.fillText('Presidente', 512, 118);
        pen.fillStyle = '#a78431';
        pen.fillRect(50, 142, 924, 10);
        return art;
      }
      pen.fillStyle = '#f7f4e1';
      pen.beginPath();
      pen.ellipse(512, 340, 489, 310, 0, 0, Math.PI * 2);
      pen.fill();
      pen.strokeStyle = '#a98335';
      pen.lineWidth = 13;
      pen.stroke();
      pen.beginPath();
      pen.ellipse(512, 340, 448, 276, 0, 0, Math.PI * 2);
      pen.strokeStyle = '#15462a';
      pen.lineWidth = 5;
      pen.stroke();
      pen.fillStyle = '#9b7430';
      pen.beginPath();
      pen.arc(512, 133, 38, 0, Math.PI * 2);
      pen.fillStyle = '#982e29';
      pen.fill();
      pen.strokeStyle = '#a98335';
      pen.lineWidth = 5;
      pen.stroke();
      pen.fillStyle = '#f7edd0';
      pen.font = 'bold 35px Georgia';
      pen.fillText('P', 512, 146);
      pen.fillStyle = '#17492c';
      pen.font = 'bold 33px Georgia';
      pen.fillText('C E R V E Z A', 512, 223);
      pen.font = 'bold italic 157px Georgia';
      pen.fillText('Presidente', 503, 385, 850);
      pen.strokeStyle = '#a98335';
      pen.lineWidth = 4;
      pen.beginPath();
      pen.moveTo(225, 420);
      pen.lineTo(798, 420);
      pen.stroke();
      pen.font = 'bold 34px Georgia';
      pen.fillText('R E G U L A R', 512, 490);
      pen.font = '25px Georgia';
      pen.fillText('REPÚBLICA DOMINICANA', 512, 548);
      return art;
    }

    function shadowMaterial() {
      const art = document.createElement('canvas');
      art.width = art.height = 128;
      const pen = art.getContext('2d');
      const shade = pen.createRadialGradient(64, 64, 5, 64, 64, 60);
      shade.addColorStop(0, '#0009');
      shade.addColorStop(1, '#0000');
      pen.fillStyle = shade;
      pen.fillRect(0, 0, 128, 128);
      return new THREE.MeshBasicMaterial({
        map: new THREE.CanvasTexture(art), transparent: true, depthWrite: false
      });
    }
  }
})();
