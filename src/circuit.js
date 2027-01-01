import * as THREE from 'three';

// All lines and pads are drawn in local board coordinates. The road follows
// the same curve as the walking rig, including its rounded ends.
export function circuitBoard(parent, length, depth, curve, roadWidth) {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = Math.round(2048 * depth / length);
  const ctx = canvas.getContext('2d');
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.scale(canvas.width / length, canvas.height / depth);
  const half = length / 2, end = depth / 2;
  const ground = ctx.createLinearGradient(-half,end,half,-end);
  ground.addColorStop(0,'#143266');
  ground.addColorStop(.55,'#0c2752');
  ground.addColorStop(1,'#10446c');
  ctx.fillStyle = ground;
  ctx.fillRect(-half,-end,length,depth);
  function track(points, color, width, blur=0) {
    ctx.beginPath();
    for (const [x,y] of points) ctx.lineTo(x,y);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.shadowBlur = blur;
    ctx.shadowColor = color;
    ctx.stroke();
    ctx.shadowBlur = 0;
  }
  function dot(x,y,r,colour) {
    ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2);
    ctx.fillStyle=colour; ctx.fill();
  }
  for(let x=-10;x<=10;x+=.5) for(let z=-5.5;z<=5.5;z+=.5) dot(x,z,.016,'#5298df99');
  for(const side of [-1,1]) {
    for(let i=0;i<7;i++) {
      const x = 8.1 - i*1.15, z = 4.5 - (i%4)*.76;
      for(let j=0;j<3;j++) {
        const start = (x-j*.22)*side;
        const y = (z+j*.11)*side;
        const trace = [[start,end*side],[start,y+side*.46],[start+side*.46,y],[start+side*(1.03+j*.05),y]];
        track(trace,'#2866a2',.023);
        dot(...trace[3],.045,j===0?'#4dcdff':'#4386c8');
      }
    }
    for(let i=0;i<5;i++) {
      const edge = half*side, y = (3.8-i*1.86)*side;
      for(let j=0;j<2;j++){
        const z=y+.2*j;
        const path=[[edge,z],[edge-side*(1.25+j*.15),z],[edge-side*(1.95+j*.15),z+.7],[edge-side*3.1,z+.7]];
        track(path,'#307cc5',.025);
        dot(...path[3],.07,'#68d3f9');
        dot(...path[3],.039,'#1a4871');
      }
    }
  }
  const route = curve.getPoints(120).map(p=>[p.x,p.z]);
  ctx.lineJoin='round';ctx.lineCap='round';
  track(route,'#1072ae',roadWidth+.25,45);
  track(route,'#32dbff',roadWidth+.125,14);
  track(route,'#b6fbff',roadWidth+.05);
  track(route,'#0d6296',roadWidth-.06);
  const texture=new THREE.CanvasTexture(canvas);
  texture.colorSpace=THREE.SRGBColorSpace;
  texture.anisotropy=4;
  const tile=new THREE.Mesh(new THREE.PlaneGeometry(length-.06,depth-.06),
    new THREE.MeshBasicMaterial({map:texture,toneMapped:false}));
  tile.rotation.x=-Math.PI/2;
  tile.position.y=.158;
  parent.add(tile);
}

export function glow(parent, x, z, radius, color) {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(radius*2,radius*2),
    new THREE.ShaderMaterial({
      uniforms:{tint:{value:new THREE.Color(color)}},
      transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
      vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader:'varying vec2 v;uniform vec3 tint;void main(){float k=1.-smoothstep(.28,.5,distance(v,vec2(.5)));gl_FragColor=vec4(tint,k*.55);}',
    }));
  mesh.rotation.x=-Math.PI/2;
  mesh.position.set(x,.165,z);
  parent.add(mesh);
}
