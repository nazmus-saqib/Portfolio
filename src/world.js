import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { createBeaver } from './beaver.js';

// The entire little world is built from geometry. It loads without model services,
// remote textures, or a second network request.
export function createWorld({ container, canvas = document.createElement('canvas'), homeMap = false, onSelect = () => {}, onReady = () => {}, reducedMotion = false, stations, onArrival = () => {} }) {
  const scene = new THREE.Scene();
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(THREE.MathUtils.clamp(window.devicePixelRatio || 1, 1.5, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  canvas.className = 'world-canvas';
  canvas.tabIndex = 0;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', 'A three-dimensional journey through Saqib’s employers, in career order. Choose a company to visit its workplace.');
  canvas.style.cssText = 'display:block;width:100%;height:100%;outline-offset:-5px;touch-action:pan-y;';
  container.append(canvas);
  const homeTarget = document.createElement('button');
  homeTarget.type = 'button'; homeTarget.className = 'world-home-target';
  homeTarget.dataset.worldHome = '';
  homeTarget.setAttribute('aria-label', 'Go to About Me');
  homeTarget.setAttribute('aria-pressed', 'true');
  homeTarget.title = 'About Me';
  homeTarget.textContent = 'About Me';
  homeTarget.addEventListener('click', () => onSelect(-1));
  container.append(homeTarget);

  const camera = new THREE.OrthographicCamera(-8, 8, 6, -6, 0.1, 100);
  const cameraBase = new THREE.Vector3(-22, 22, 23);
  const idleYaw = Math.atan2(cameraBase.x, cameraBase.z);
  camera.position.copy(cameraBase);
  const lookAt = new THREE.Vector3(0, 0.35, 0);
  camera.lookAt(lookAt);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xe5e9ef, 2.8));
  const sunlight = new THREE.DirectionalLight(0xffffff, 4);
  sunlight.position.set(-5, 12, 9);
  sunlight.castShadow = true;
  sunlight.shadow.mapSize.set(1536, 1536);
  Object.assign(sunlight.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 0.5, far: 38 });
  sunlight.shadow.bias = -0.0005;
  sunlight.shadow.normalBias = 0.025;
  sunlight.shadow.radius = 4;
  scene.add(sunlight);
  const coolLight = new THREE.DirectionalLight(0xf0faff, 1.2);
  coolLight.position.set(8, 6, -8);
  scene.add(coolLight);

  const palette = {
    stone: 0xffffff, edge: 0xe8ebef, chalk: 0xffffff, navy: 0x173a55,
    sage: 0xb9c8b5, moss: 0x7b9474, terracotta: 0xd69c7a, amber: 0x1479b8,
    paper: 0xffffff, gray: 0x8694a7, dark: 0x222c2d, skin: 0xb87b52,
    wood: 0xe5c79e, white: 0xffffff,
    terrain: 0xbfd6e6, warmTerrain: 0xe4d4b6,
    road: 0xd7ba80, laneMark: 0xa98746, pad: 0xd2eaf7,
  };
  const materials = {};
  function material(color, extras = {}) {
    return new THREE.MeshStandardMaterial({ color, roughness: 0.82, metalness: 0.02, ...extras });
  }
  for (const [name, color] of Object.entries(palette)) materials[name] = material(color);
  const geometries = new Map();
  function roundedGeometry(w, h, d, r = 0.05) {
    const key = [w, h, d, r].join(':');
    if (!geometries.has(key)) geometries.set(key, new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2, h / 2, d / 2)));
    return geometries.get(key);
  }
  function box(parent, w, h, d, x, y, z, mat = 'chalk', radius = 0.04) {
    const mesh = new THREE.Mesh(roundedGeometry(w, h, d, radius), typeof mat === 'string' ? materials[mat] : mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function cylinder(parent, rt, rb, height, x, y, z, mat = 'chalk', segments = 24) {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, height, segments), typeof mat === 'string' ? materials[mat] : mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function sphere(parent, radius, x, y, z, mat = 'sage', scale = [1, 1, 1]) {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 20, 14), typeof mat === 'string' ? materials[mat] : mat);
    mesh.position.set(x, y, z);
    mesh.scale.set(...scale);
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function lineBetween(parent, start, end, radius, mat = 'navy') {
    const a = new THREE.Vector3(...start), b = new THREE.Vector3(...end);
    const mesh = cylinder(parent, radius, radius, a.distanceTo(b), 0, 0, 0, mat, 12);
    mesh.position.copy(a).add(b).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.sub(a).normalize());
    return mesh;
  }
  function signTexture(text, background = '#ffffff', color = '#173a55', width = 512, height = 160) {
    const element = document.createElement('canvas');
    element.width = width; element.height = height;
    const ctx = element.getContext('2d');
    ctx.fillStyle = background; ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = '600 48px sans-serif'; ctx.fillText(text, width / 2, height / 2);
    const texture = new THREE.CanvasTexture(element);
    texture.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshStandardMaterial({ map: texture, roughness: 0.9 });
  }
  function sign(parent, text, w, h, x, y, z, bg, color) {
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), signTexture(text, bg, color));
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }
  function plant(parent, x, z, scale = 1) {
    const group = new THREE.Group(); group.position.set(x, 0.21, z); group.scale.setScalar(scale);
    parent.add(group);
    cylinder(group, 0.22, 0.15, 0.33, 0, 0.17, 0, 'terracotta');
    cylinder(group, 0.19, 0.19, 0.025, 0, 0.345, 0, 'edge');
    for (let i = 0; i < 5; i++) {
      const angle = i * Math.PI * 0.4;
      const leaf = sphere(group, 0.15, Math.sin(angle) * 0.12, 0.56 + (i % 2) * 0.1, Math.cos(angle) * 0.12, i % 2 ? 'moss' : 'sage', [0.55, 1.65, 0.6]);
      leaf.rotation.set(Math.sin(angle) * 0.5, 0, Math.cos(angle) * 0.5);
    }
    return group;
  }
  function tree(parent, x, z, scale = 1, color = 'sage') {
    const group = new THREE.Group(); group.position.set(x, 0.2, z); group.scale.setScalar(scale);
    parent.add(group);
    cylinder(group, 0.07, 0.1, 1.25, 0, 0.65, 0, 'wood');
    lineBetween(group, [0, 0.85, 0], [0.32, 1.3, 0.1], 0.04, 'wood');
    sphere(group, 0.51, 0, 1.52, 0, color, [1, 1.15, 0.9]);
    sphere(group, 0.39, 0.3, 1.6, 0.06, color);
    sphere(group, 0.38, -0.27, 1.48, 0.04, color);
    return group;
  }

  const world = new THREE.Group();
  world.position.y = -0.55;
  scene.add(world);
  const defaultStations = [
    { id: 'synesis', company: 'Synesis IT', color: 'navy' },
    { id: 'iquantile', company: 'iQuantile', color: 'sage' },
    { id: 'istoreisend', company: 'iStoreiSend', color: 'wood' },
    { id: 'innovibiz', company: 'Innovibiz Inc.', color: 'amber' },
    { id: 'dynamic', company: 'Dynamic Infotech', color: 'gray' },
    { id: 'ups', company: 'The UPS Store Canada', color: 'terracotta' },
    { id: 'identify', company: 'Identify BDA', color: 'moss' },
  ];
  const companyStations = stations?.length ? stations : defaultStations;
  const routeSpan = companyStations.length * 2.5;
  const bend = Math.min(1.55, routeSpan / 10);
  const routeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-routeSpan / 2, 0, 0),
    new THREE.Vector3(-routeSpan / 4, 0, -bend),
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(routeSpan / 4, 0, bend),
    new THREE.Vector3(routeSpan / 2, 0, 0),
  ]);
  routeCurve.arcLengthDivisions = 512;
  routeCurve.updateArcLengths();
  const routeLength = routeCurve.getLength();
  const routeStartPoint = routeCurve.getPointAt(0);
  const routeEndPoint = routeCurve.getPointAt(1);
  const slabLength = routeSpan + 3.7;
  const slabDepth = 2 * (bend + 4.15);
  const roadWidth = 1.64;
  const walkingHeight = 0.08;

  function roadPoint(distance) {
    return routeCurve.getPointAt(THREE.MathUtils.clamp(distance / routeLength, 0, 1));
  }
  function roadTangent(distance) {
    return routeCurve.getTangentAt(THREE.MathUtils.clamp(distance / routeLength, 0, 1));
  }
  function roadNormal(tangent) {
    return new THREE.Vector3(-tangent.z, 0, tangent.x);
  }

  // An open, gently winding road makes room for the additional workplace.
  box(world, slabLength, 0.5, slabDepth, 0, -0.1, 0, 'terrain', 0.035);
  box(world, slabLength, 0.26, slabDepth, 0, -0.46, 0, 'edge', 0.045);
  const warmLength = routeSpan * 2.35 / companyStations.length;
  box(world, warmLength, 0.018, slabDepth - 0.08, -slabLength / 2 + warmLength / 2, 0.144, 0, 'warmTerrain', 0.005);

  // The visible road ribbon, center marks and character all use one curve.
  const roadSegments = Math.ceil(routeLength * 10);
  const roadVertices = [], roadIndices = [];
  for (let i = 0; i <= roadSegments; i++) {
    const distance = routeLength * i / roadSegments;
    const point = roadPoint(distance);
    const normal = roadNormal(roadTangent(distance));
    for (const side of [1, -1]) {
      const edge = point.clone().addScaledVector(normal, side * roadWidth / 2);
      roadVertices.push(edge.x, 0.189, edge.z);
    }
    if (i < roadSegments) {
      const left = i * 2, right = left + 1, nextLeft = left + 2, nextRight = left + 3;
      roadIndices.push(left, nextLeft, right, right, nextLeft, nextRight);
    }
  }
  const roadGeometry = new THREE.BufferGeometry();
  roadGeometry.setAttribute('position', new THREE.Float32BufferAttribute(roadVertices, 3));
  roadGeometry.setIndex(roadIndices);
  roadGeometry.computeVertexNormals();
  const road = new THREE.Mesh(roadGeometry, materials.road);
  road.receiveShadow = true;
  world.add(road);
  for (const point of [routeStartPoint, routeEndPoint]) {
    const cap = cylinder(world, roadWidth / 2, roadWidth / 2, 0.038, point.x, 0.17, point.z, 'road', 64);
    cap.castShadow = false;
  }
  for (let distance = 0.55; distance < routeLength - 0.35; distance += 0.54) {
    const point = roadPoint(distance);
    const tangent = roadTangent(distance);
    const dash = box(world, 0.29, 0.008, 0.043, point.x, 0.193, point.z, 'laneMark', 0.003);
    dash.rotation.y = Math.atan2(-tangent.z, tangent.x);
    dash.castShadow = false;
  }

  // A broad, soft shadow grounds the long base when real-time shadows are off.
  const shadowCanvas = document.createElement('canvas'); shadowCanvas.width = 128; shadowCanvas.height = 128;
  const sctx = shadowCanvas.getContext('2d');
  const gradient = sctx.createRadialGradient(64, 64, 12, 64, 64, 63);
  gradient.addColorStop(0, 'rgba(23,58,85,0.08)'); gradient.addColorStop(1, 'rgba(23,58,85,0)');
  sctx.fillStyle = gradient; sctx.fillRect(0, 0, 128, 128);
  const groundShadow = new THREE.Mesh(new THREE.PlaneGeometry(slabLength + 5, slabDepth + 5), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shadowCanvas), transparent: true, depthWrite: false }));
  groundShadow.rotation.x = -Math.PI / 2; groundShadow.position.y = -1.3; scene.add(groundShadow);

  const stationData = companyStations.map((station, index) => {
    const id = station.id || defaultStations.find(item => item.company === station.company)?.id || `company-${index + 1}`;
    const layout = defaultStations.find(item => item.id === id);
    const distance = (index + 1) * routeLength / companyStations.length;
    const point = roadPoint(distance);
    const tangent = roadTangent(distance);
    const normal = roadNormal(tangent);
    const side = index % 2 === 0 ? -1 : 1;
    const position = point.clone().addScaledVector(normal, side * 2.45);
    const labelAnchor = point.clone()
      .addScaledVector(tangent, side > 0 ? 0.5 : -0.12)
      .addScaledVector(normal, side * (side > 0 ? 4.02 : 2.62));
    labelAnchor.y = side > 0 ? 0 : 2.55;
    const startYear = station.start?.slice(0, 4);
    const endYear = station.end?.slice(0, 4);
    const period = startYear ? [startYear, endYear === startYear ? '' : endYear || 'Present'].filter(Boolean).join('–') : '';
    const country = station.location === 'Toronto' ? 'Canada' : station.location?.split(',').at(-1).trim();
    return {
      id,
      name: station.label || station.company || defaultStations[index]?.company || `Company ${index + 1}`,
      company: station.company || station.label || defaultStations[index]?.company,
      journeyNumber: station.journeyNumber ?? index + 1,
      period: [period, country].filter(Boolean).join(' · '),
      distance,
      normal,
      position: [position.x, 0, position.z],
      stop: [point.x, walkingHeight, point.z],
      labelAnchor,
      side,
      color: layout?.color || 'sage',
    };
  });
  const stationGroupsById = new Map(), hits = [], labels = [], markers = [];
  const targetMarkers = [];
  const padOutline = new THREE.MeshBasicMaterial({color: 0x1072ae, toneMapped:false, transparent: true, opacity: 0.55, side: THREE.DoubleSide});
  const homeMarker = cylinder(world, 0.41, 0.41, 0.025, routeStartPoint.x, 0.202, routeStartPoint.z, 'amber', 48);
  homeMarker.userData.station = -1;
  hits.push(homeMarker);

  stationData.forEach((station, index) => {
    const group = new THREE.Group(); group.position.set(...station.position); group.scale.setScalar(.78);
    group.name = `workplace-${station.id}`;
    world.add(group); stationGroupsById.set(station.id, group);
    const platform = cylinder(group, 1.72, 1.72, 0.15, 0, 0.225, 0, 'pad', 64);
    platform.userData.station = index; hits.push(platform);
    const outline = new THREE.Mesh(new THREE.RingGeometry(1.665, 1.72, 64), padOutline);
    outline.rotation.x = -Math.PI / 2;
    outline.position.y = 0.305;
    group.add(outline);
    // A short connection visually ties the off-road workplace to its stop.
    const connectorLength = 2.45 - roadWidth / 2 - 1.25;
    const connectorPoint = roadPoint(station.distance)
      .addScaledVector(station.normal, station.side * (roadWidth / 2 + connectorLength / 2));
    const connector = box(world, 0.11, 0.016, connectorLength, connectorPoint.x, 0.174, connectorPoint.z, 'amber', 0.004);
    connector.rotation.y = Math.atan2(station.normal.x, station.normal.z);
    connector.castShadow = false;
    const hit = new THREE.Mesh(new THREE.BoxGeometry(3.3, 2.4, 2.9), new THREE.MeshBasicMaterial({ visible: false }));
    hit.position.y = 1.2; hit.userData.station = index; group.add(hit); hits.push(hit);
    const marker = cylinder(world, 0.29, 0.29, 0.035, station.stop[0], 0.198, station.stop[2], 'chalk', 32);
    const inner = cylinder(world, 0.105, 0.105, 0.04, station.stop[0], 0.218, station.stop[2], station.color, 24);
    markers.push(marker); targetMarkers.push(inner);
    const label = document.createElement('button');
    label.type = 'button'; label.className = 'world-label';
    const journeyNumber = String(station.journeyNumber).padStart(2, '0');
    const name = document.createElement('span'); name.className = 'world-label-name';
    name.textContent = `${journeyNumber} ${station.name}`;
    const period = document.createElement('span'); period.className = 'world-label-period';
    period.textContent = station.period;
    label.append(name);
    if (station.period) label.append(' ', period);
    label.setAttribute('aria-label', `Visit Company: ${label.textContent}`);
    label.style.position = 'absolute'; label.style.zIndex = '2';
    label.style.transform = 'translate(-50%, -50%)';
    label.addEventListener('click', () => onSelect(index));
    container.append(label); labels.push(label);
  });
  // Keyboard navigation follows the same current-to-earliest order as the sidebar.
  const labelOrder = stationData.map((_, index) => index);
  labelOrder.sort((a, b) => stationData[b].journeyNumber - stationData[a].journeyNumber);
  labelOrder.forEach(index => container.append(labels[index]));

  // Synesis IT — a design studio with a pinboard, screen, desk and sketches.
  if (stationGroupsById.has('synesis')) {
    const group = stationGroupsById.get('synesis');
    box(group, 2.65, 1.92, 0.16, 0, 1.25, -0.97, 'navy', 0.09);
    box(group, 2.2, 1.35, 0.045, 0, 1.34, -0.87, 'sage', 0.04);
    sign(group, 'STUDIO', 1.06, 0.3, 0, 2, -0.872, '#1479b8', '#ffffff');
    [-0.68, 0, 0.68].forEach((x, i) => {
      const sheet = box(group, 0.46, 0.66, 0.025, x, 1.34, -0.83, i === 1 ? 'paper' : 'chalk', 0.015);
      sheet.rotation.z = (i - 1) * 0.04;
      box(group, 0.3, 0.05, 0.02, x, 1.5, -0.81, i === 1 ? 'terracotta' : 'navy', 0.007);
      box(group, 0.28, 0.21, 0.02, x, 1.3, -0.81, i === 1 ? 'sage' : 'edge', 0.01);
    });
    box(group, 2.45, 0.12, 0.86, 0, 0.92, 0.05, 'wood', 0.05);
    [-0.95, 0.95].forEach(x => box(group, 0.08, 0.6, 0.65, x, 0.6, 0.05, 'navy'));
    box(group, 0.85, 0.6, 0.07, 0.25, 1.3, -0.15, 'navy');
    box(group, 0.74, 0.47, 0.018, 0.25, 1.31, -0.102, 'paper', 0.015);
    box(group, 0.14, 0.11, 0.02, 0.03, 1.4, -0.087, 'terracotta', 0.01);
    box(group, 0.3, 0.035, 0.02, 0.32, 1.4, -0.087, 'sage', 0.005);
    box(group, 0.5, 0.2, 0.02, 0.25, 1.2, -0.087, 'edge', 0.01);
    box(group, 0.06, 0.21, 0.06, 0.25, 1.03, -0.15, 'navy');
    box(group, 0.36, 0.035, 0.24, 0.25, 1, -0.1, 'navy', 0.02);
    box(group, 0.55, 0.025, 0.21, 0.25, 1, 0.29, 'paper', 0.015);
    cylinder(group, 0.095, 0.075, 0.18, -0.8, 1.08, 0.08, 'terracotta');
    plant(group, 1.2, 0.94, 0.9);
    const chair = new THREE.Group(); chair.position.set(-0.55, 0, 0.73); group.add(chair);
    box(chair, 0.5, 0.1, 0.5, 0, 0.64, 0, 'terracotta', 0.07);
    box(chair, 0.5, 0.52, 0.08, 0, 0.88, 0.23, 'terracotta', 0.06);
    cylinder(chair, 0.04, 0.04, 0.3, 0, 0.43, 0, 'navy');
    box(chair, 0.55, 0.05, 0.4, 0, 0.29, 0, 'navy');
  }

  // iStoreiSend — an automated fulfillment cell: robot, conveyor and scanner.
  let fulfillmentTime = 0;
  let updateFulfillment = () => {};
  if (stationGroupsById.has('istoreisend')) {
    const group = stationGroupsById.get('istoreisend');
    group.name = 'automated-fulfillment-cell';
    const alloy = material(0xe8f2f8, { metalness: 0.32, roughness: 0.42 });
    const cyan = material(0xa6ddf8, { emissive: 0x3aa7de, emissiveIntensity: 0.45, roughness: 0.35 });
    const graphite = material(0x1e5273, { metalness: 0.35, roughness: 0.48 });
    const parcel = (parent, x, y, z, size = 0.34) => {
      const item = new THREE.Group(); item.position.set(x, y, z); parent.add(item);
      box(item, size, size * 0.8, size * 0.86, 0, 0, 0, 'wood', 0.025);
      box(item, 0.065, size * 0.8 + 0.006, size * 0.86 + 0.006, 0, 0, 0, 'paper', 0.005);
      box(item, 0.13, 0.075, 0.012, 0.055, -0.015, size * 0.43 + 0.01, 'chalk', 0.003);
      return item;
    };

    // Low enclosed conveyor with visible rollers and illuminated edge rails.
    const conveyor = new THREE.Group(); conveyor.name = 'automatic-parcel-conveyor'; group.add(conveyor);
    box(conveyor, 2.95, 0.28, 0.9, 0, 0.64, 0.6, alloy, 0.07);
    box(conveyor, 2.72, 0.055, 0.66, 0, 0.81, 0.6, graphite, 0.02);
    [-1.12, 1.12].forEach(x => [-0.3, 0.3].forEach(z => box(conveyor, 0.13, 0.25, 0.13, x, 0.41, 0.6 + z, 'navy', 0.02)));
    [-0.42, 0.42].forEach(z => box(conveyor, 2.8, 0.045, 0.035, 0, 0.77, 0.6 + z, cyan, 0.012));
    for (let i = 0; i < 13; i++) {
      const roller = cylinder(conveyor, 0.035, 0.035, 0.62, -1.25 + i * 0.208, 0.848, 0.6, alloy, 12);
      roller.rotation.x = Math.PI / 2;
    }
    const packages = [parcel(conveyor, -1, 1.025, 0.6), parcel(conveyor, 0, 1.025, 0.6), parcel(conveyor, 1, 1.025, 0.6)];

    // A scanning portal reads each parcel before automated dispatch.
    const scanner = new THREE.Group(); scanner.name = 'automated-dispatch-scanner'; scanner.position.x = 0.87; group.add(scanner);
    [0.06, 1.14].forEach(z => {
      box(scanner, 0.2, 1.03, 0.17, 0, 1.32, z, alloy, 0.04);
      box(scanner, 0.035, 0.75, 0.035, -0.111, 1.34, z, cyan, 0.008);
    });
    box(scanner, 0.25, 0.21, 1.25, 0, 1.89, 0.6, graphite, 0.04);
    box(scanner, 0.05, 0.035, 1.02, -0.139, 1.86, 0.6, cyan, 0.009);
    const scanMaterial = new THREE.MeshBasicMaterial({ color: 0x70c7f0, transparent: true, opacity: 0.13, side: THREE.DoubleSide, depthWrite: false });
    const scan = new THREE.Mesh(new THREE.PlaneGeometry(1.02, 0.89), scanMaterial);
    scan.rotation.y = Math.PI / 2; scan.position.set(0, 1.34, 0.6); scanner.add(scan);

    // Articulated pick-and-place robot, with contrasting joints and a two-finger gripper.
    const robot = new THREE.Group(); robot.name = 'robotic-parcel-handler'; robot.position.set(-0.78, 0.3, -0.58); group.add(robot);
    box(robot, 0.72, 0.14, 0.72, 0, 0.08, 0, graphite, 0.06);
    cylinder(robot, 0.24, 0.3, 0.31, 0, 0.29, 0, alloy);
    cylinder(robot, 0.255, 0.255, 0.055, 0, 0.47, 0, cyan);
    const turret = new THREE.Group(); turret.position.y = 0.5; robot.add(turret);
    const shoulder = new THREE.Group(); turret.add(shoulder);
    sphere(shoulder, 0.17, 0, 0, 0, graphite);
    box(shoulder, 0.29, 0.69, 0.27, 0, 0.36, 0, graphite, 0.07);
    box(shoulder, 0.21, 0.48, 0.035, 0, 0.36, 0.151, alloy, 0.02);
    box(shoulder, 0.045, 0.45, 0.025, 0.135, 0.36, 0.1, cyan, 0.012);
    const elbow = new THREE.Group(); elbow.position.y = 0.72; shoulder.add(elbow);
    sphere(elbow, 0.18, 0, 0, 0, graphite);
    cylinder(elbow, 0.095, 0.095, 0.385, 0, 0, 0, cyan, 24).rotation.x = Math.PI / 2;
    box(elbow, 0.25, 0.6, 0.23, 0, 0.32, 0, alloy, 0.055);
    const wrist = new THREE.Group(); wrist.position.y = 0.64; elbow.add(wrist);
    sphere(wrist, 0.12, 0, 0, 0, graphite);
    box(wrist, 0.36, 0.1, 0.18, 0, -0.1, 0, cyan, 0.025);
    [-0.145, 0.145].forEach(x => box(wrist, 0.065, 0.22, 0.15, x, -0.23, 0, graphite, 0.015));
    const heldParcel = parcel(wrist, 0, -0.32, 0, 0.29);

    // Compact automated storage bays and a dispatch display complete the cell.
    box(group, 0.8, 1.4, 0.59, 1.02, 1.01, -0.76, graphite, 0.08);
    [0.6, 1.02, 1.44].forEach(y => {
      box(group, 0.62, 0.32, 0.045, 1.02, y, -0.445, alloy, 0.025);
      box(group, 0.42, 0.025, 0.02, 1.02, y - 0.09, -0.413, cyan, 0.006);
    });
    sign(group, 'AUTO FULFILLMENT', 1.55, 0.25, 0.08, 2.21, -0.66, '#173a55', '#ffffff');
    box(group, 1.74, 0.35, 0.1, 0.08, 2.21, -0.73, graphite, 0.04);
    cylinder(group, 0.035, 0.035, 0.39, 0.8, 1.87, -0.75, alloy, 12);

    updateFulfillment = time => {
      packages.forEach((item, index) => {
        const progress = (time * 0.13 + index / packages.length + 0.08) % 1;
        item.position.x = -1.25 + progress * 2.5;
        const edgeScale = Math.min(1, progress * 12, (1 - progress) * 12);
        item.scale.setScalar(edgeScale);
      });
      const cycle = time * 0.7;
      turret.rotation.y = -0.58 + Math.sin(cycle) * 0.43;
      shoulder.rotation.z = -0.58 + Math.sin(cycle + 0.5) * 0.15;
      elbow.rotation.z = -1.52 + Math.sin(cycle - 0.3) * 0.22;
      wrist.rotation.z = -shoulder.rotation.z - elbow.rotation.z;
      heldParcel.visible = Math.sin(cycle) > -0.4;
      scanMaterial.opacity = 0.1 + (Math.sin(time * 2.4) + 1) * 0.035;
    };
    updateFulfillment(0);
  }

  // iQuantile — connected teams and organization-management systems.
  if (stationGroupsById.has('iquantile')) {
    const group = stationGroupsById.get('iquantile');
    box(group, 2.45, 1.68, 0.16, 0, 1.15, -0.67, 'sage', 0.1);
    box(group, 2.17, 1.37, 0.035, 0, 1.16, -0.57, 'chalk');
    sign(group, 'CONNECTED', 1.8, 0.24, 0, 1.73, -0.54, '#ffffff', '#1479b8');
    box(group, 0.53, 0.32, 0.04, 0, 1.43, -0.53, 'navy');
    [-0.67, 0, 0.67].forEach((x, i) => {
      lineBetween(group, [0, 1.25, -0.5], [x, 0.9, -0.5], 0.014, 'wood');
      box(group, 0.48, 0.32, 0.04, x, 0.89, -0.48, i === 1 ? 'terracotta' : 'paper');
    });
    box(group, 1.75, 0.11, 0.71, 0, 0.67, 0.56, 'navy');
    [-0.65, 0.65].forEach(x => box(group, 0.07, 0.37, 0.56, x, 0.45, 0.56, 'wood'));
    box(group, 0.9, 0.07, 0.5, 0, 0.77, 0.56, 'paper');
    plant(group, 1.05, 0.8, 0.8);
  }

  // Innovibiz — a technology company workstation with a wireframe display and a mobile screen.
  if (stationGroupsById.has('innovibiz')) {
    const group = stationGroupsById.get('innovibiz');
    box(group, 2.48, 0.12, 1.22, 0, 0.94, 0.02, 'wood', 0.075);
    [-0.98, 0.98].forEach(x => box(group, 0.13, 0.64, 0.98, x, 0.61, 0.02, 'navy', 0.035));
    box(group, 1.85, 1.3, 0.12, -0.24, 1.73, -0.39, 'navy', 0.075);
    box(group, 1.66, 1.1, 0.035, -0.24, 1.73, -0.31, 'paper', 0.035);
    box(group, 0.1, 0.21, 0.09, -0.24, 1.09, -0.39, 'gray');
    box(group, 0.44, 0.045, 0.32, -0.24, 1.02, -0.34, 'navy');
    box(group, 1.48, 0.18, 0.018, -0.24, 2.13, -0.285, 'amber', 0.015);
    box(group, 0.49, 0.27, 0.02, -0.64, 1.79, -0.284, 'sage', 0.02);
    [1.93, 1.79, 1.65, 1.48].forEach(y => box(group, 0.56, 0.044, 0.023, 0.1, y, -0.281, 'gray', 0.012));
    box(group, 0.53, 0.058, 0.02, -0.64, 1.51, -0.284, 'wood', 0.015);
    box(group, 0.46, 0.82, 0.12, 0.89, 1.43, 0.24, 'navy', 0.075);
    box(group, 0.34, 0.64, 0.028, 0.89, 1.44, 0.309, 'chalk', 0.037);
    box(group, 0.26, 0.14, 0.017, 0.89, 1.62, 0.331, 'amber', 0.025);
    [1.46, 1.35, 1.24].forEach(y => box(group, 0.23, 0.045, 0.017, 0.89, y, 0.331, 'sage', 0.012));
    box(group, 0.82, 0.05, 0.25, -0.24, 1.04, 0.4, 'navy', 0.035);
  }

  // Dynamic Infotech — desktop setup, live rack equipment and service kit.
  if (stationGroupsById.has('dynamic')) {
    const group = stationGroupsById.get('dynamic');
    group.name = 'dynamic-infotech-network-workplace';

    // The open-front rack makes switches, patch ports and server trays legible
    // at the normal road overview distance.
    const rack = new THREE.Group(); rack.position.set(-0.82, 0, -0.62); group.add(rack);
    rack.name = 'network-server-rack';
    box(rack, 1.02, 0.13, 0.76, 0, 0.36, 0, 'navy');
    box(rack, 1.02, 0.12, 0.76, 0, 2.22, 0, 'navy');
    [-0.46, 0.46].forEach(x => {
      box(rack, 0.1, 1.87, 0.72, x, 1.29, 0, 'navy', 0.02);
      box(rack, 0.035, 1.75, 0.035, x, 1.28, 0.386, 'gray', 0.008);
    });
    box(rack, 0.84, 1.7, 0.045, 0, 1.28, -0.35, 'dark', 0.01);
    [0.66, 0.96, 1.26, 1.56].forEach((y, row) => {
      box(rack, 0.8, 0.22, 0.62, 0, y, 0.015, 'gray', 0.025);
      box(rack, 0.73, 0.16, 0.026, 0, y, 0.34, 'navy', 0.015);
      [-0.23, -0.13, -0.03, 0.07].forEach(x => box(rack, 0.055, 0.025, 0.012, x, y, 0.358, 'gray', 0.005));
      sphere(rack, 0.023, 0.25, y + 0.025, 0.365, row % 2 ? 'amber' : 'sage');
      sphere(rack, 0.016, 0.31, y + 0.025, 0.365, 'paper');
    });
    box(rack, 0.8, 0.23, 0.61, 0, 1.91, 0.01, 'paper', 0.025);
    [-0.28, -0.17, -0.06, 0.05, 0.16, 0.27].forEach(x => {
      box(rack, 0.065, 0.07, 0.025, x, 1.92, 0.33, 'navy', 0.008);
      box(rack, 0.04, 0.015, 0.015, x, 2, 0.35, 'sage', 0.004);
    });
    const cable = (points, shade, radius = 0.018) => {
      const curve = new THREE.CatmullRomCurve3(points.map(point => new THREE.Vector3(...point)));
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 20, radius, 6, false), materials[shade]);
      mesh.castShadow = true; group.add(mesh);
    };
    cable([[-1.1, 1.91, -0.27], [-1.1, 1.72, -0.13], [-0.64, 1.7, -0.11], [-0.64, 1.58, -0.26]], 'amber');
    cable([[-0.89, 1.91, -0.27], [-0.89, 1.62, -0.09], [-0.53, 1.55, -0.08], [-0.53, 1.26, -0.26]], 'sage');
    cable([[-0.52, 0.64, -0.27], [-0.33, 0.41, -0.14], [0.35, 0.32, -0.1], [1.15, 0.42, 0.19]], 'navy', 0.023);
    sign(rack, 'NETWORK', 0.83, 0.22, 0, 2.22, 0.392, '#173a55', '#ffffff');

    // A desktop computer, keyboard, tower and setup screen explain the other
    // half of the role without borrowing the laptop used by the UX workplaces.
    box(group, 1.05, 0.11, 0.73, 0.99, 0.99, 0.47, 'wood');
    [0.58, 1.39].forEach(x => box(group, 0.065, 0.62, 0.57, x, 0.62, 0.47, 'navy', 0.015));
    box(group, 0.78, 0.58, 0.075, 0.93, 1.43, 0.29, 'navy', 0.045);
    box(group, 0.67, 0.46, 0.018, 0.93, 1.44, 0.337, 'paper', 0.015);
    box(group, 0.07, 0.14, 0.07, 0.93, 1.09, 0.29, 'gray');
    box(group, 0.35, 0.025, 0.23, 0.93, 1.055, 0.33, 'navy');
    box(group, 0.54, 0.035, 0.21, 0.87, 1.065, 0.66, 'navy', 0.015);
    [-0.16, -0.05, 0.06, 0.17].forEach(x => box(group, 0.075, 0.012, 0.1, 0.87 + x, 1.089, 0.66, 'gray', 0.006));
    sphere(group, 0.07, 1.29, 1.085, 0.67, 'paper', [0.7, 0.36, 1]);
    box(group, 0.27, 0.55, 0.43, 1.27, 0.6, 0.44, 'gray', 0.035);
    box(group, 0.19, 0.43, 0.025, 1.27, 0.62, 0.67, 'navy', 0.015);
    sphere(group, 0.018, 1.27, 0.77, 0.691, 'sage');
    sign(group, 'SETUP', 0.53, 0.14, 0.93, 1.55, 0.351, '#ffffff', '#1479b8');
    box(group, 0.5, 0.045, 0.015, 0.93, 1.4, 0.355, 'stone', 0.008);
    box(group, 0.37, 0.045, 0.018, 0.865, 1.4, 0.367, 'sage', 0.008);
    box(group, 0.32, 0.025, 0.012, 0.93, 1.3, 0.355, 'gray', 0.005);

    box(group, 0.48, 0.22, 0.32, -1.02, 0.43, 0.87, 'terracotta', 0.04);
    lineBetween(group, [-1.19, 0.58, 0.87], [-0.85, 0.58, 0.87], 0.023, 'navy');
  }

  // Identify BDA — dependencies, approvals, people, and delivery.
  if (stationGroupsById.has('identify')) {
    const group = stationGroupsById.get('identify');
    box(group, 2.4, 1.55, 0.12, -0.05, 1.38, -0.7, 'wood', 0.05);
    box(group, 2.2, 1.35, 0.035, -0.05, 1.38, -0.615, 'paper', 0.025);
    sign(group, 'MAKE IT HAPPEN', 1.75, 0.23, -0.05, 1.89, -0.59, '#ffffff', '#173a55');
    for (let i = 0; i < 3; i++) {
      const x = -0.76 + i * 0.71;
      box(group, 0.5, 0.045, 0.018, x, 1.65, -0.59, i === 2 ? 'sage' : 'terracotta', 0.01);
      for (let j = 0; j < 2 + (i % 2); j++) {
        box(group, 0.47, 0.2, 0.02, x, 1.43 - j * 0.24, -0.59, j === 0 ? 'stone' : 'chalk', 0.015);
        box(group, 0.27, 0.025, 0.01, x, 1.47 - j * 0.24, -0.572, 'gray', 0.005);
      }
    }
    [-0.96, 0.87].forEach(x => box(group, 0.06, 0.5, 0.07, x, 0.56, -0.7, 'navy', 0.015));
    box(group, 1.8, 0.1, 0.78, -0.15, 0.91, 0.53, 'navy', 0.05);
    [-0.85, 0.55].forEach(x => box(group, 0.07, 0.58, 0.64, x, 0.58, 0.53, 'wood', 0.02));
    const laptop = box(group, 0.65, 0.44, 0.045, -0.36, 1.21, 0.43, 'sage'); laptop.rotation.x = -0.1;
    box(group, 0.66, 0.03, 0.4, -0.36, 0.99, 0.59, 'sage', 0.015);
    box(group, 0.43, 0.02, 0.35, 0.35, 0.99, 0.59, 'paper', 0.01).rotation.y = -0.15;
    cylinder(group, 0.09, 0.07, 0.17, 0.42, 1.07, 0.34, 'terracotta');
    plant(group, 1.17, 0.7, 0.85);
  }

  // A retail graphic design workstation represents The UPS Store experience.
  if (stationGroupsById.has('ups')) {
    const group = stationGroupsById.get('ups');
    const brown = material(0x704B38);
    const gold = material(0xD9AF56);
    box(group, 2.45, 0.13, 0.92, 0, 0.94, 0, 'wood', 0.05);
    [-1, 1].forEach(x => box(group, 0.18, 0.64, 0.75, x, 0.58, 0, brown));
    box(group, 1.3, 0.86, 0.14, -0.17, 1.51, -0.2, brown, 0.07);
    box(group, 1.13, 0.68, 0.035, -0.17, 1.52, -0.115, 'paper', 0.02);
    box(group, 0.36, 0.46, 0.024, -0.49, 1.51, -0.085, 'terracotta', 0.01);
    [gold, 'navy', 'sage'].forEach((color, i) =>
      box(group, 0.33, 0.105, 0.026, 0.12, 1.69 - i * 0.17, -0.085, color, 0.008));
    box(group, 0.1, 0.23, 0.1, -0.17, 1.11, -0.2, brown);
    box(group, 0.48, 0.041, 0.26, -0.17, 1.03, -0.13, brown);
    box(group, 0.55, 0.022, 0.31, -0.24, 1.024, 0.29, 'paper', 0.01);
    [0, 1, 2].forEach(i => {
      const sample = box(group, 0.39, 0.021, 0.26, 0.66 + i * 0.055, 1.022 + i * 0.023, 0.21 - i * 0.025, ['sage', 'paper', 'terracotta'][i], 0.01);
      sample.rotation.y = i * 0.13;
    });
    box(group, 0.52, 0.5, 0.51, 0.95, 0.53, -0.68, 'wood', 0.04);
    box(group, 0.56, 0.055, 0.51, 0.95, 0.81, -0.68, gold, 0.01);
    plant(group, -1.28, 0.72, 0.65);
  }

  // Place greenery at open edges of the winding route.
  tree(world, routeStartPoint.x - 0.24, routeStartPoint.z - 3.2, 0.7);
  tree(world, routeStartPoint.x - 0.15, routeStartPoint.z + 3.1, 0.62);
  tree(world, routeEndPoint.x + 0.55, routeEndPoint.z + 3.2, 0.68);
  if (stationData.length >= 4) tree(world, stationData[2].stop[0] + 1.1, -slabDepth / 2 + 0.75, 0.52);

  // The beaver uses the same walking rig and path as the original guide.
  const { person, personBody, leftLeg, rightLeg, greet, pose } = createBeaver();
  world.add(person);
  person.scale.setScalar(1.52);

  // The sky-blue location halo follows the beaver along the road.
  const halo = new THREE.Mesh(new THREE.RingGeometry(0.35, 0.39, 48), new THREE.MeshBasicMaterial({ color: palette.amber, transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false }));
  halo.rotation.x = -Math.PI / 2; halo.position.y = 0.194; world.add(halo);
  // The character starts at the About Me end of the road.
  person.position.set(routeStartPoint.x, walkingHeight, routeStartPoint.z);
  person.rotation.y = idleYaw;

  const clock = new THREE.Clock();
  let frame, disposed = false, paused = false, exploring = false, activeIndex = -1;
  let desiredYaw = idleYaw, travelSpeed = 0, walkPhase = 0, routeDistance = 0, walkTarget = null;
  const pointer = new THREE.Vector2();
  const heldKeys = new Set();
  const projected = new THREE.Vector3();
  const raycaster = new THREE.Raycaster();
  let lastAutoSelect = 0;
  let userMoved = false;
  let selectingFromMovement = false;
  let size = { width: 1, height: 1 };

  // Measure the actual road and workplaces in the orthographic view.
  scene.updateMatrixWorld(true); camera.updateMatrixWorld(true);
  const frameBounds = new THREE.Box2();
  const viewMatrix = new THREE.Matrix4(), viewCorner = new THREE.Vector3();
  world.traverse(object => {
    if (!object.isMesh || !object.material.visible) return;
    if (!object.geometry.boundingBox) object.geometry.computeBoundingBox();
    const bounds = object.geometry.boundingBox;
    viewMatrix.multiplyMatrices(camera.matrixWorldInverse, object.matrixWorld);
    for (const x of [bounds.min.x, bounds.max.x]) {
      for (const y of [bounds.min.y, bounds.max.y]) {
        for (const z of [bounds.min.z, bounds.max.z]) {
          viewCorner.set(x, y, z).applyMatrix4(viewMatrix);
          frameBounds.expandByPoint(new THREE.Vector2(viewCorner.x, viewCorner.y));
        }
      }
    }
  });
  const frameCenter = frameBounds.getCenter(new THREE.Vector2());
  const frameSize = frameBounds.getSize(new THREE.Vector2());
  const startTangent = roadTangent(0);
  const homeAnchor = new THREE.Vector3(routeStartPoint.x, 0.16, routeStartPoint.z)
    .addScaledVector(startTangent, -0.5)
    .addScaledVector(roadNormal(startTangent), 1.8);
  function footerInset() {
    const footer = container.parentElement?.querySelector('.stage-tools');
    const controls = container.parentElement?.querySelector('.touch-controls');
    const start = Math.min(footer?.offsetTop ?? size.height, controls && !controls.hidden ? controls.offsetTop : size.height);
    return Math.min(Math.max(10, size.height - start + 9), size.height * 0.48);
  }
  function labelTopInset() {
    if (size.width < 480 && size.height >= 205) return 62;
    return size.width >= 480 && size.height > 300 ? 71 : 9;
  }
  function updateLabels() {
    // Use the space above the model for labels so they clear the character.
    const topInset = 10, bottomInset = footerInset();
    const placements = [];
    const narrow = homeMap ? size.width < 390 || size.height < 350 : size.width < 670 || size.height < 420;
    const compact = narrow && size.height >= 205;
    const boardWidth = frameSize.x * size.width / (camera.right - camera.left);
    if (homeMap) {
      container.classList.toggle('small-board',boardWidth < 690);
      container.classList.toggle('labels-only',!narrow && boardWidth < 528);
    }
    const positionLabel = (label, anchor, visible, verticalOffset = 0, horizontalOffset = 0) => {
      label.hidden = !visible;
      if (!visible) return;
      projected.copy(anchor); world.localToWorld(projected); projected.project(camera);
      const halfWidth = label.offsetWidth / 2;
      const halfHeight = label.offsetHeight / 2;
      const x = compact
        ? (label === homeTarget ? halfWidth + 10 : size.width - halfWidth - 10)
        : THREE.MathUtils.clamp((projected.x * 0.5 + 0.5) * size.width + horizontalOffset, halfWidth + 8, Math.max(halfWidth + 8, size.width - halfWidth - 8));
      const lowest = Math.max(topInset + halfHeight, size.height - bottomInset - halfHeight);
      const y = compact ? 10 + halfHeight : THREE.MathUtils.clamp((-projected.y * 0.5 + 0.5) * size.height + verticalOffset, topInset + halfHeight, lowest);
      placements.push({ label, left: x, top: y, width: label.offsetWidth, height: label.offsetHeight });
    };
    homeTarget.hidden = size.width < 44 || size.height < 44;
    homeTarget.setAttribute('aria-pressed', String(activeIndex === -1));
    positionLabel(homeTarget, homeAnchor, !homeTarget.hidden, 45, -36);
    stationData.forEach((station, index) => {
      const label = labels[index];
      if (station.id === 'ups' && homeMap) {
        const number = String(station.journeyNumber).padStart(2,'0');
        const name = boardWidth < 528 && !narrow ? 'UPS Store' : station.name;
        label.querySelector('.world-label-name').textContent = `${number} ${name}`;
      }
      label.classList.toggle('is-active', index === activeIndex);
      label.setAttribute('aria-pressed', String(index === activeIndex));
      // Offset labels away from the two bends in the road and the end platform.
      const lower = station.side > 0;
      const dx = {identify:20, dynamic:-46, synesis:-8, iquantile:-26, innovibiz:8}[station.id] ?? (lower ? -10 : -34);
      const dy = station.id === 'iquantile' ? 28 : lower ? 37 : -42;
      positionLabel(label, station.labelAnchor, !narrow || (activeIndex === index && size.height >= 155), dy, dx);
    });

    // Place each name in the empty space just beyond its station, scaled
    // to the board rather than the viewport. Keep sightlines down the road.
    if (homeMap && !narrow && boardWidth < 720) {
      const scale = size.width / (camera.right - camera.left);
      const width = boardWidth;
      const centre = size.height / 2 + (camera.top + camera.bottom - frameCenter.y * 2) * scale / 2;
      const rise = Math.max(.078 * width, labels[0].offsetHeight + 6);
      const first = Math.max(centre - .103 * width, 9 + labels[0].offsetHeight / 2 + rise * 3);
      // Give the four lower labels more room on narrow desktop maps.
      const tight = width < 455;
      const anchors = [
        [tight ? -.36 : -.314, centre + .251 * width],
        [-.38, first],
        [tight ? -.095 : -.073, centre + .178 * width],
        [-.198, first - rise],
        [tight ? .19 : .169, centre + (tight ? .145 : .128) * width],
        [-.016, first - rise * 2],
        [.393, centre + (tight ? 0 : .023 * width)],
        [.19, first - rise * 3],
      ];
      placements.forEach((item, i) => {
        const [x, y] = anchors[i];
        item.left = THREE.MathUtils.clamp(size.width / 2 + width * x, item.width/2+6, size.width-item.width/2-6);
        item.top = THREE.MathUtils.clamp(y, item.height/2+8, size.height-item.height/2-8);
        item.label.style.left = `${item.left}px`;
        item.label.style.top = `${item.top}px`;
      });
      return;
    }

    const placed = [];
    placements.sort((a, b) => Number(b.label === homeTarget) - Number(a.label === homeTarget) || a.top - b.top);
    for (const item of placements) {
      const gap = 8;
      const overlaps = (top, other) => Math.abs(item.left - other.left) < (item.width + other.width) / 2 + gap
        && Math.abs(top - other.top) < (item.height + other.height) / 2 + gap;
      const lowest = size.height - bottomInset - item.height / 2;
      const candidates = [item.top, ...placed.flatMap(other => [
        other.top + (item.height + other.height) / 2 + gap,
        other.top - (item.height + other.height) / 2 - gap,
      ])].filter(top => top >= (compact ? 8 : topInset) + item.height / 2 && top <= lowest)
        .sort((a, b) => Math.abs(a - item.top) - Math.abs(b - item.top));
      const top = candidates.find(candidate => placed.every(other => !overlaps(candidate, other))) ?? item.top;
      item.label.style.left = `${item.left}px`;
      item.label.style.top = `${top}px`;
      placed.push({ ...item, top });
    }
  }
  function resize() {
    if (disposed) return;
    size = { width: Math.max(container.clientWidth, 1), height: Math.max(container.clientHeight, 1) };
    renderer.setSize(size.width, size.height, false);
    const topInset = labelTopInset(), bottomInset = footerInset();
    const availableWidth = Math.max(1, size.width - 28);
    const availableHeight = Math.max(1, size.height - topInset - bottomInset);
    const pixelsPerUnit = Math.min(availableWidth / frameSize.x, availableHeight / frameSize.y);
    const halfWidth = size.width / (2 * pixelsPerUnit), halfHeight = size.height / (2 * pixelsPerUnit);
    const screenCenter = topInset + availableHeight / 2;
    const centerY = frameCenter.y + (screenCenter - size.height / 2) / pixelsPerUnit;
    camera.left = frameCenter.x - halfWidth; camera.right = frameCenter.x + halfWidth;
    camera.top = centerY + halfHeight; camera.bottom = centerY - halfHeight;
    camera.updateProjectionMatrix();
    updateLabels();
    renderOnce();
  }
  const resizeObserver = new ResizeObserver(resize); resizeObserver.observe(container);
  document.fonts.ready.then(() => { if (!disposed) updateLabels(); });

  function updateCanvasDescription() {
    const controls = exploring
      ? 'Explore Saqib’s career road. Move forward with Right, Up, D or W and back with Left, Down, A or S.'
      : 'A three-dimensional road through Saqib’s career in chronological order. Choose a company to visit its workplace, or About Me to return to the start.';
    const workplace = activeIndex === -1
      ? ' Meet Saqib at the start of the road for his professional overview.'
      : stationData[activeIndex]?.id === 'istoreisend'
      ? ' The iStoreiSend illustration shows automated fulfillment with a robotic parcel handler, moving conveyor, illuminated scanner, and automated storage.'
      : stationData[activeIndex]?.id === 'dynamic'
        ? ' The Dynamic Infotech workplace contains a desktop computer setup, a cabled server rack, and a service kit.'
        : stationData[activeIndex]?.id === 'innovibiz'
          ? ' At Innovibiz Inc., a technology company, the illustration shows a UX design desk with desktop and mobile wireframes.'
          : stationData[activeIndex]?.id === 'ups'
            ? ' The UPS Store illustration shows a retail graphic design workstation with a computer and design samples.'
            : '';
    canvas.setAttribute('aria-label', controls + workplace);
  }
  function setGesture(gesture) {
    if (container.dataset.gesture !== gesture) container.dataset.gesture = gesture;
  }
  function arrive() {
    desiredYaw = idleYaw;
    const still = reducedMotion || paused;
    if (still) person.rotation.y = idleYaw;
    const side = (stationData[activeIndex] ?? stationData[0]).side;
    // At a bend the next workplace may be across the road but still on the
    // same side of the screen. Aim at its position in the camera's view.
    const next = stationData[activeIndex + 1];
    const direction = next && new THREE.Vector3().fromArray(next.position)
      .sub(person.position).applyQuaternion(camera.quaternion.clone().invert());
    container.dataset.greetingPaw = side < 0 ? 'right' : 'left';
    setGesture(greet(side, direction, still));
    onArrival(activeIndex);
  }
  function select(index) {
    const requestedIndex = Number(index);
    activeIndex = requestedIndex === -1 ? -1 : Math.max(0, Math.min(stationData.length - 1, requestedIndex || 0));
    container.dataset.activeCompany = activeIndex === -1 ? 'About Me' : stationData[activeIndex].company;
    container.dataset.activeStation = String(activeIndex);
    updateCanvasDescription();
    labels.forEach((label, i) => label.classList.toggle('is-active', i === activeIndex));
    markers.forEach((marker, i) => marker.material = i === activeIndex ? materials.amber : materials.chalk);
    updateLabels();
    if (selectingFromMovement) return;

    travelSpeed = 0;
    const destination = activeIndex === -1 ? 0 : stationData[activeIndex].distance;
    userMoved = false;
    clearKeys();
    if (reducedMotion || paused) {
      setRouteDistance(destination);
      walkTarget = null;
      arrive();
    } else {
      walkTarget = Math.abs(routeDistance - destination) > 0.035 ? destination : null;
      if (walkTarget === null) {
        setRouteDistance(destination);
        arrive();
      }
    }
    container.dataset.traveling = String(walkTarget !== null);
    renderOnce();
  }

  function setRouteDistance(distance) {
    routeDistance = THREE.MathUtils.clamp(distance, 0, routeLength);
    routeCurve.getPointAt(routeDistance / routeLength, person.position);
    person.position.y = walkingHeight;
  }
  function faceRoute(direction) {
    const tangent = roadTangent(routeDistance);
    desiredYaw = Math.atan2(tangent.x * direction, tangent.z * direction);
  }
  function stepDirection(direction) {
    return direction === 'up' || direction === 'right' ? 1 : -1;
  }
  function move(direction) {
    const step = stepDirection(direction);
    const destination = THREE.MathUtils.clamp(routeDistance + step * 0.62, 0, routeLength);
    userMoved = true;
    if (reducedMotion || paused) {
      if (Math.abs(destination - routeDistance) > 0.001) {
        setRouteDistance(destination);
        faceRoute(step);
        person.rotation.y = desiredYaw;
      }
      walkTarget = null;
      setGesture(pose(true,0,0,true));
      checkStation();
    } else {
      walkTarget = Math.abs(destination - routeDistance) > 0.001 ? destination : null;
    }
    container.dataset.traveling = String(walkTarget !== null);
    renderOnce();
  }
  function checkStation() {
    if (!userMoved) return;
    const now = performance.now();
    const atStart = routeDistance < .15;
    const index = atStart ? -1 : stationData.findIndex(station => Math.abs(routeDistance - station.distance) < .45);
    if (!atStart && index < 0) return;
    const stopped = walkTarget === null && (!heldKeys.size || paused || reducedMotion);
    if (index !== activeIndex && (stopped || now - lastAutoSelect > 450)) {
      lastAutoSelect = now;
      selectingFromMovement = true;
      try { onSelect(index); }
      finally { selectingFromMovement = false; }
    }
    // When using the arrow keys, acknowledge a stop on release, not in passing.
    if (stopped && index === activeIndex) {
      userMoved = false;
      arrive();
    }
  }
  const keyDirections = { ArrowUp: 'up', w: 'up', W: 'up', ArrowDown: 'down', s: 'down', S: 'down', ArrowLeft: 'left', a: 'left', A: 'left', ArrowRight: 'right', d: 'right', D: 'right' };
  function onKeyDown(event) {
    if (!exploring || document.activeElement !== canvas || !keyDirections[event.key]) return;
    event.preventDefault(); heldKeys.add(event.key); walkTarget = null; userMoved = true;
    container.dataset.traveling = 'false';
    if ((reducedMotion || paused) && !event.repeat) move(keyDirections[event.key]);
  }
  function onKeyUp(event) { heldKeys.delete(event.key); }
  function clearKeys() { heldKeys.clear(); }
  function onPointerMove(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.set(((event.clientX - rect.left) / rect.width - 0.5) * 2, ((event.clientY - rect.top) / rect.height - 0.5) * 2);
    const normalized = new THREE.Vector2(pointer.x, -pointer.y);
    raycaster.setFromCamera(normalized, camera);
    canvas.style.cursor = raycaster.intersectObjects(hits, false).length ? 'pointer' : (exploring ? 'crosshair' : 'default');
  }
  let pointerStart;
  function onPointerDown(event) { pointerStart = [event.clientX, event.clientY]; }
  function onPointerUp(event) {
    if (!pointerStart || Math.hypot(event.clientX - pointerStart[0], event.clientY - pointerStart[1]) > 10) return;
    const rect = canvas.getBoundingClientRect();
    raycaster.setFromCamera(new THREE.Vector2((event.clientX - rect.left) / rect.width * 2 - 1, -(event.clientY - rect.top) / rect.height * 2 + 1), camera);
    const intersections = raycaster.intersectObjects(hits, false);
    if (intersections.length) onSelect(intersections[0].object.userData.station);
    if (exploring) canvas.focus({ preventScroll: true });
  }
  function onPointerLeave() { pointer.set(0, 0); }
  canvas.addEventListener('keydown', onKeyDown); window.addEventListener('keyup', onKeyUp);
  canvas.addEventListener('blur', clearKeys); window.addEventListener('blur', clearKeys);
  canvas.addEventListener('pointermove', onPointerMove); canvas.addEventListener('pointerleave', onPointerLeave);
  canvas.addEventListener('pointerdown', onPointerDown); canvas.addEventListener('pointerup', onPointerUp);

  function renderOnce() {
    if (disposed) return;
    halo.position.x = person.position.x; halo.position.z = person.position.z;
    container.dataset.routeStart = '0';
    container.dataset.routeEnd = '1';
    container.dataset.routePosition = String(routeDistance / routeLength);
    renderer.render(scene, camera);
  }
  function animate() {
    if (disposed) return;
    frame = undefined;
    // Still modes render in response to navigation and resize; no idle animation
    // loop is necessary while the visitor reads or requests reduced motion.
    if (paused || reducedMotion) return;
    frame = requestAnimationFrame(animate);
    const delta = Math.min(clock.getDelta(), 0.05);
    const startDistance = routeDistance;
    let walking = false;
    if (!reducedMotion && exploring && heldKeys.size) {
      let direction = 0;
      for (const key of heldKeys) direction += stepDirection(keyDirections[key]);
      if (direction) {
        direction = Math.sign(direction);
        const previousDistance = routeDistance;
        setRouteDistance(routeDistance + direction * delta * 2.25);
        faceRoute(direction);
        walking = Math.abs(routeDistance - previousDistance) > 0.00001;
      }
    } else if (!reducedMotion && walkTarget !== null) {
      const remaining = walkTarget - routeDistance;
      if (Math.abs(remaining) < 0.005) {
        travelSpeed = 0;
        setRouteDistance(walkTarget);
        walkTarget = null;
        if (!userMoved) arrive();
      } else {
        const direction = Math.sign(remaining);
        // Ease into a walk and brake over the remaining distance to the stop.
        travelSpeed = Math.min(4.25, travelSpeed + delta * 13, Math.sqrt(20 * Math.abs(remaining)));
        setRouteDistance(routeDistance + direction * Math.min(Math.abs(remaining), delta * travelSpeed));
        faceRoute(direction);
        walking = true;
      }
    }
    container.dataset.traveling = String(walking || walkTarget !== null);
    if (!reducedMotion) {
      const angleDelta = Math.atan2(Math.sin(desiredYaw - person.rotation.y), Math.cos(desiredYaw - person.rotation.y));
      person.rotation.y += angleDelta * (1 - Math.exp(-12 * delta));
      const limbBlend = 1 - Math.exp(-22 * delta);
      walkPhase += Math.abs(routeDistance - startDistance) * 3.1;
      const stride = walking ? Math.sin(walkPhase) * 0.4 : 0;
      leftLeg.rotation.x = THREE.MathUtils.lerp(leftLeg.rotation.x, stride, limbBlend);
      rightLeg.rotation.x = THREE.MathUtils.lerp(rightLeg.rotation.x, -stride, limbBlend);
      setGesture(pose(walking, stride, delta));
      const lift = walking ? Math.sin(walkPhase) ** 2 * .032 : Math.sin(clock.elapsedTime * 1.7) * .006;
      personBody.position.y = THREE.MathUtils.lerp(personBody.position.y, lift, limbBlend);
      targetMarkers.forEach((marker, index) => {
        const scale = index === activeIndex ? 1 + Math.sin(clock.elapsedTime * 2.5) * 0.07 : 1;
        marker.scale.set(scale, 1, scale);
      });
    }
    fulfillmentTime += delta;
    updateFulfillment(fulfillmentTime);
    checkStation(); renderOnce();
  }
  resize(); select(-1); animate(); onReady();

  return {
    goTo: select,
    setPaused(value) {
      paused = !!value;
      if (paused) {
        clearKeys();
        cancelAnimationFrame(frame);
        frame = undefined;
      } else if (!reducedMotion && frame === undefined) {
        clock.getDelta();
        animate();
      }
      renderOnce();
    },
    setExploring(value, focus = true) {
      exploring = !!value; clearKeys();
      updateCanvasDescription();
      if (exploring && focus) canvas.focus({ preventScroll: true });
      resize();
    },
    move,
    dispose() {
      disposed = true; cancelAnimationFrame(frame); resizeObserver.disconnect();
      window.removeEventListener('keyup', onKeyUp); window.removeEventListener('blur', clearKeys);
      canvas.removeEventListener('keydown', onKeyDown); canvas.removeEventListener('blur', clearKeys);
      canvas.removeEventListener('pointermove', onPointerMove); canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('pointerdown', onPointerDown); canvas.removeEventListener('pointerup', onPointerUp);
      const geometrySet = new Set(), materialSet = new Set(), textureSet = new Set();
      scene.traverse(object => {
        if (object.geometry) geometrySet.add(object.geometry);
        if (object.material) for (const mat of (Array.isArray(object.material) ? object.material : [object.material])) {
          materialSet.add(mat); if (mat.map) textureSet.add(mat.map);
        }
      });
      geometrySet.forEach(item => item.dispose()); textureSet.forEach(item => item.dispose()); materialSet.forEach(item => item.dispose());
      renderer.dispose(); renderer.forceContextLoss(); labels.forEach(label => label.remove()); homeTarget.remove(); canvas.remove();
    },
  };
}
