/* Clear Climb Web: low-poly mountain terrain for the About section. Plain WebGL, no libraries. */
(function () {
  var sec = document.getElementById('about');
  if (!sec) return;
  var cv = document.createElement('canvas');
  cv.className = 'terrain'; cv.setAttribute('aria-hidden', 'true');
  var gl = cv.getContext('webgl', { antialias: true, alpha: false, powerPreference: 'low-power' });
  if (!gl) return;

  var VS = 'attribute vec2 p;uniform float t,asp,sc;uniform vec2 m;varying float vz,vh;' +
    'float hs(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}' +
    'float vn(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}' +
    'float rg(vec2 q){float a=.5,s=0.;for(int i=0;i<4;i++){float n=1.-abs(vn(q)*2.-1.);s+=n*n*a;q=q*2.03+vec2(1.7,9.2);a*=.5;}return s;}' +
    'void main(){float x=p.x*15.,z=p.y*22.;float h=rg(vec2(x*.22,(z+t)*.22));' +
    'float side=smoothstep(1.2,7.,abs(x));float y=h*(.15+side*3.4);' +
    'vec3 v=vec3(x-m.x*1.6,y-(2.4+m.y*.5+sc*.8),z+2.2);' +
    'float c=cos(-.2),s2=sin(-.2);v.yz=vec2(v.y*c-v.z*s2,v.y*s2+v.z*c);' +
    'float n=.4,f=48.;float f1=1.7;' +
    'gl_Position=vec4(v.x*f1/asp,v.y*f1,v.z*(f+n)/(f-n)-2.*f*n/(f-n),v.z);vz=v.z;vh=y;}';
  var FS = 'precision mediump float;uniform vec3 col;uniform float line;varying float vz,vh;' +
    'void main(){float fog=1.-smoothstep(7.,30.,vz);float k=line>.5?(.28+vh*.2)*fog:0.;' +
    'vec3 bg=vec3(.067);gl_FragColor=vec4(mix(bg,col,k),1.);}';

  function sh(type, src) { var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null; }
  var vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) return;
  var pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);

  var NX = 110, NZ = 64, pos = [], tri = [], ln = [], i, j;
  for (j = 0; j < NZ; j++) for (i = 0; i < NX; i++) pos.push(i / (NX - 1) * 2 - 1, j / (NZ - 1));
  for (j = 0; j < NZ - 1; j++) for (i = 0; i < NX - 1; i++) {
    var a = j * NX + i, b = a + 1, c = a + NX, d = c + 1;
    tri.push(a, c, b, b, c, d);
    ln.push(a, b, a, c);
  }
  var vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pos), gl.STATIC_DRAW);
  var loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  var tb = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, tb); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(tri), gl.STATIC_DRAW);
  var lb = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, lb); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ln), gl.STATIC_DRAW);
  var U = {}; ['t', 'asp', 'sc', 'm', 'col', 'line'].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });
  gl.enable(gl.DEPTH_TEST); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1, 1);
  gl.uniform3f(U.col, 1, 1, 1);

  sec.appendChild(cv); sec.classList.add('has-terrain');
  var mx = 0, my = 0, tx = 0, ty = 0, time = 0, last = 0, vis = false, raf = 0;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function size() {
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5), w = cv.clientWidth, h = cv.clientHeight;
    cv.width = Math.max(1, Math.round(w * dpr)); cv.height = Math.max(1, Math.round(h * dpr));
    gl.viewport(0, 0, cv.width, cv.height); gl.uniform1f(U.asp, cv.width / cv.height);
  }
  function draw() {
    var r = sec.getBoundingClientRect(), prog = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
    mx += (tx - mx) * 0.05; my += (ty - my) * 0.05;
    gl.clearColor(0.067, 0.067, 0.067, 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform1f(U.t, time); gl.uniform1f(U.sc, prog); gl.uniform2f(U.m, mx, my);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, tb); gl.uniform1f(U.line, 0); gl.drawElements(gl.TRIANGLES, tri.length, gl.UNSIGNED_SHORT, 0);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, lb); gl.uniform1f(U.line, 1); gl.drawElements(gl.LINES, ln.length, gl.UNSIGNED_SHORT, 0);
  }
  function loop(ts) {
    var dt = Math.min(0.05, (ts - last) / 1000 || 0); last = ts; time += dt * 0.7;
    draw(); raf = vis && !document.hidden ? requestAnimationFrame(loop) : 0;
  }
  function start() { if (!raf && !still) { last = performance.now(); raf = requestAnimationFrame(loop); } }
  size(); time = 4; draw();
  if ('ResizeObserver' in window) new ResizeObserver(function () { size(); draw(); }).observe(cv);
  new IntersectionObserver(function (e) { vis = e[0].isIntersecting; if (vis) start(); }, { rootMargin: '100px' }).observe(sec);
  document.addEventListener('visibilitychange', start);
  if (!still && matchMedia('(pointer: fine)').matches) addEventListener('pointermove', function (e) { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; }, { passive: true });
  cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); vis = false; });
})();
