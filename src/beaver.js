import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// The beaver faces local +Z. Its head tips up towards the isometric camera.
export function createBeaver() {
  function group(parent, x = 0, y = 0, z = 0) {
    const part = new THREE.Group();
    part.position.set(x, y, z);
    parent?.add(part);
    return part;
  }
  const person = group();
  person.name = 'Career guide — beaver';
  const personBody = group(person);
  // Facing +Z, the guide's right paw appears on the viewer's left.
  const rightLeg = group(personBody, -.182, .465, 0);
  const leftLeg = group(personBody, .182, .465, 0);
  const head = group(personBody, 0, 1.474, .01);
  head.rotation.set(-.54, 0, -.053);
  const smile = group(head, 0, -.155, .455);
  const muzzle = group(head);
  const eyes = group(head, 0, .044, .393);
  const tail = group(personBody, 0, .322, -.18);
  tail.rotation.order = 'YXZ';
  tail.rotation.set(.15, -1.17, -.41);

  // Batch by pivot, with soft colour transitions baked into the fur.
  const material = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .74 });
  const batches = new Map();
  function piece(parent, geometry, tint, shade) {
    const colour = new THREE.Color(tint);
    const position = geometry.attributes.position;
    const rgb = new THREE.BufferAttribute(new Float32Array(position.count * 3), 3);
    if (shade) {
      geometry.computeBoundingBox();
      const { min, max } = geometry.boundingBox;
      const shadow = new THREE.Color(shade);
      const mixed = new THREE.Color();
      for (let i = 0; i < rgb.count; i++) {
        const t = THREE.MathUtils.smoothstep(position.getY(i), min.y, max.y);
        mixed.lerpColors(shadow, colour, t);
        rgb.setXYZ(i, mixed.r, mixed.g, mixed.b);
      }
    } else {
      for (let i = 0; i < rgb.count; i++) rgb.setXYZ(i, colour.r, colour.g, colour.b);
    }
    geometry.setAttribute('color', rgb);
    if (!geometry.index) geometry.setIndex(Array.from({ length: rgb.count }, (_, i) => i));
    if (!batches.has(parent)) batches.set(parent, []);
    batches.get(parent).push(geometry);
  }
  function oval(parent, colour, x, y, z, w, h, d, roll = 0, shade) {
    const size = Math.max(w,h,d);
    const segments = size > .39 ? 36 : size > .18 ? 24 : size > .055 ? 16 : 12;
    const geometry = new THREE.SphereGeometry(1, segments, segments * .75);
    piece(parent, geometry.scale(w,h,d).rotateZ(roll).translate(x,y,z), colour, shade);
  }
  function arc(parent, colour, radius, points) {
    const line = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
    piece(parent, new THREE.TubeGeometry(line, 10, radius, 6), colour);
  }
  const chestnut = 0xa95226, walnut = 0x602c19, cocoa = 0x34191a;
  const honey = 0xf0ae60, cream = 0xffcf86, ink = 0x170e12;
  oval(personBody, chestnut, 0,.709,0, .41,.5,.356, 0, walnut);
  oval(personBody, cream, 0,.69,.222, .302,.396,.181, 0, 0xdd883e);
  for (const side of [-1,1]) {
    const leg = side < 0 ? rightLeg : leftLeg;
    oval(leg, chestnut, 0,-.084,0, .153,.205,.171);
    oval(leg, walnut, 0,-.259,.085, .158,.13,.232);
    for (const toe of [-1,0,1]) {
      oval(leg, walnut, .084*toe,-.272,.241-.03*Math.abs(toe), .073,.087,.09);
    }
  }
  // Mirror the shoulder pivot so both paws have the same articulated fingers.
  function makeArm(side) {
    const mount = group(personBody);
    mount.scale.x = -side;
    const shoulder = group(mount, -.331, .949, .035);
    const elbow = group(shoulder, 0, -.255, .035);
    elbow.rotation.order = 'ZXY';
    const paw = group(elbow, 0, -.212, .008);
    const thumb = group(paw);
    const indexFinger = group(paw, -.04, -.096, .018);
    const fingers = group(paw);
    oval(shoulder, chestnut, -.027,-.125,.033, .126,.213,.136, -.09, walnut);
    oval(elbow, chestnut, 0,-.087,0, .112,.185,.116, 0, walnut);
    oval(paw, 0x914322, 0,-.033,0, .145,.143,.1, 0, walnut);
    oval(paw, 0xe69a5b, 0,-.033,.087, .084,.07,.018);
    oval(thumb, walnut, -.117,-.043,.037, .059,.092,.066, -.5);
    oval(indexFinger, 0x76361d, 0,-.08,0, .056,.121,.055, 0, walnut);
    for (let i=0; i<2; i++) {
      oval(fingers, 0x76361d, .034 + i*.078,-.152+i*.03,.018, .051,.093,.054, .1+i*.21, walnut);
    }
    return { side, shoulder, elbow, paw, thumb, fingers, indexFinger, raised: 0, pointing: 0 };
  }
  const arms = [makeArm(-1), makeArm(1)];

  // The scarf's folded edge and clasp remain visible at small scale.
  oval(personBody, 0xbd1d14, 0,1.061,0, .435,.133,.414, 0, 0x8b0d16);
  oval(personBody, 0xed321c, 0,1.098,.027, .44,.113,.41, -.08, 0xca1018);
  oval(personBody, 0xbd1d14, -.203,.889,.366, .083,.178,.041, -.45);
  oval(personBody, 0xed321c, -.157,.857,.397, .074,.17,.046, .06, 0xb51417);
  oval(personBody, 0xffc441, -.161,1.038,.424, .061,.061,.035, 0, 0xcb6d13);

  // Double lobes of the muzzle frame the paired flat incisors.
  oval(head, chestnut, 0,0,0, .503,.444,.435, 0, 0x78321a);
  // Raised corners frame the incisors. The tongue is visible on a broad grin.
  const grin = new THREE.Shape();
  grin.moveTo(-.29,.049);
  grin.quadraticCurveTo(0,-.059,.29,.049);
  grin.bezierCurveTo(.25,-.27,-.25,-.27,-.29,.049);
  piece(smile, new THREE.ShapeGeometry(grin), 0x421421);
  oval(smile, 0xe95757, 0,-.147,.005, .138,.041,.01);
  for (const side of [-1,1]) {
    oval(head, walnut, side*.374,.30,-.016, .139,.149,.095, -side*.32);
    oval(head, 0xe98e64, side*.378,.308,.04, .088,.091,.059, 0, 0x973a2e);
    oval(head, chestnut, side*.262,-.109,.171, .23,.209,.199, 0, 0x833017);
    oval(muzzle, 0xf68866, side*.337,-.089,.357, .072,.043,.031, side*.09, 0xc0462c);
    const eye = side*.222;
    oval(eyes, ink, eye,0,0, .085,.096,.059, 0, 0x42201a);
    oval(eyes, 0xffffff, eye-.024,.034,.053, .027,.027,.01);
    oval(eyes, 0xffeacf, eye+.029,-.021,.054, .012,.012,.006);
    arc(head, walnut,.015, [[side*.171,.18,.377],[eye,.202,.352],[side*.274,.175,.32]]);
    const tooth = new RoundedBoxGeometry(.087,.147,.071, 3,.021);
    piece(muzzle, tooth.translate(side*.05,-.256,.474), 0xfffcf2);
    oval(muzzle, cream, side*.107,-.114,.435, .158,.125,.127, side*.09, honey);
  }
  oval(head, 0x32191a, 0,-.039,.548, .105,.063,.049, 0, ink);
  oval(head, 0xa98e86, -.023,-.021,.592, .036,.01,.008);
  oval(head, chestnut, -.044,.43,-.009, .057,.118,.059, .83);
  oval(head, chestnut, .041,.432,-.002, .051,.095,.054, .42);

  // An oval paddle with raised criss-cross ridges on its upper surface.
  oval(tail, walnut, 0,0,-.578, .244,.092,.584, 0, 0x361a16);
  for (const slope of [-1,1]) {
    for (let i = -2; i <= 2; i++) {
      const points = [];
      const offset = i * .16;
      for (let n = -6; n <= 6; n++) {
        const x = .037 * n;
        const z = slope * .931 * x + offset;
        const depth = 1 - (x/.244)**2 - (z/.584)**2;
        if (depth > .045) points.push([x, .092*Math.sqrt(depth), z-.578]);
      }
      arc(tail, cocoa, .009, points);
    }
  }
  for (const [part, pieces] of batches) {
    const mesh = new THREE.Mesh(mergeGeometries(pieces), material);
    mesh.castShadow = true;
    part.add(mesh);
    pieces.forEach(p => p.dispose());
  }
  let elapsed = 0, arrivalTime = 0, atStop = false;
  let greetingSide = -1, pointSide = 0, elevation = 0, grinAmount = 0;
  const { clamp, damp, lerp, smoothstep } = THREE.MathUtils;

  // Wave towards this workplace, then indicate the next one along the road.
  // At the last workplace, finish with an open palm and a smile.
  function greet(side, direction, still) {
    greetingSide = side;
    pointSide = direction ? Math.sign(direction.x) || side : 0;
    elevation = direction ? clamp(Math.atan2(direction.y, Math.abs(direction.x)), -.45, .94) : 0;
    atStop = true;
    arrivalTime = still ? 3 : 0;
    if (still) {
      grinAmount = 1;
      leftLeg.rotation.x = rightLeg.rotation.x = 0;
      personBody.position.y = 0;
    }
    return pose(false, 0, 0, still);
  }

  function pose(walking, stride, delta, still = false) {
    if (walking) atStop = false;
    elapsed += delta;
    if (atStop) arrivalTime += delta;
    const idle = still ? 0 : Math.sin(elapsed * 1.7);
    const t = arrivalTime;
    const point = pointSide ? smoothstep(t, 1.75, 2.32) : 0;
    const wave = smoothstep(t, .12, .57) * (1 - smoothstep(t, 1.65, 1.99));
    const nod = smoothstep(t, 1.83, 2.14) * (1 - smoothstep(t, 2.14, 2.55));
    const lift = atStop ? smoothstep(t, .1, .55) : 0;
    const sway = Math.sin((t-.55)*Math.PI*3.7) * wave;
    const ease = (from,to,speed) => still ? to : damp(from,to,speed,delta);
    grinAmount = ease(grinAmount, atStop ? 1 : 0, 12);
    let reach = 0;
    for (const arm of arms) {
      const { side, shoulder, elbow, paw, thumb, fingers, indexFinger } = arm;
      // Transfer the gesture to the opposite paw only when the view calls for it.
      const palm = side === greetingSide ? lift * (1 - point) : 0;
      const finger = side === pointSide ? lift * point : 0;
      const raised = arm.raised = ease(arm.raised, palm + finger, 25);
      const pointing = arm.pointing = ease(arm.pointing, finger, 25);
      reach += pointing;
      shoulder.position.x = -.331 - .066*raised;
      shoulder.rotation.x = lerp(ease(shoulder.rotation.x, -side*stride*.8, 22), -.49, raised);
      shoulder.rotation.z = -.13 - raised * (1.73 + .08*sway) + pointing * (.31-.52*elevation-.025*idle);
      elbow.rotation.x = -1.42 * (1-raised);
      elbow.rotation.z = -.21 - raised * (.73+.30*sway) + pointing * (.68-.36*elevation);
      paw.rotation.z = raised * (-.06 - .33*sway) + pointing * (.15-.12*elevation);
      paw.rotation.x = -1.42 * (1-raised);
      thumb.position.set(.11*pointing, .064*pointing, .05*pointing);
      indexFinger.position.x = -.04 - .035*pointing;
      fingers.scale.y = .42 + .58*raised - .42*pointing;
      indexFinger.scale.y = .38 + .62*raised + .36*pointing;
      indexFinger.rotation.z = -.12*raised + .27*pointing;
    }
    smile.scale.set(.67 + .33*grinAmount, .63 + .37*grinAmount, 1);
    muzzle.position.y = .043*grinAmount;
    head.rotation.x = ease(head.rotation.x, walking ? -.2 : -.54 + idle*.016 + .16*nod - .09*elevation*reach, 10);
    head.rotation.y = ease(head.rotation.y, pointSide*.25*reach, 8);
    head.rotation.z = ease(head.rotation.z, walking ? stride*.09 :
      lerp(greetingSide*(.053 - idle*.024 + .049*sway), -pointSide*(.115 + idle*.024), reach), 9);
    tail.rotation.y = ease(tail.rotation.y, walking ? stride*.58 : -1.17 + idle*.042, 8);
    tail.rotation.x = ease(tail.rotation.x, walking ? .14 + stride*.07 : .15, 8);
    const blink = Math.abs((elapsed % 4.9) - 3.8);
    eyes.scale.y = still ? 1 : (.1 + .9*smoothstep(blink, 0, .096)) * (1-.1*grinAmount);
    if (!atStop) return walking ? 'walk' : 'idle';
    if (t < 2) return 'wave';
    return pointSide ? 'point' : 'smile';
  }
  return { person, personBody, leftLeg, rightLeg, greet, pose };
}
