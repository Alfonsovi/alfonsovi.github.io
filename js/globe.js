/* Globo 3D: mapa mundial de partículas (Three.js). */
(function(){
  var canvas = document.getElementById("gl");
  var zone = document.getElementById("globeZone");
  function globeFailed(){
    document.body.classList.add("globe-failed");
    window.__globeReady = true;   /* entry never hangs waiting */
  }
  function initGlobe(){
  document.body.classList.remove("globe-failed");
  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  } catch(e){ globeFailed(); return; }
  /* Contained resolution on mobile: fewer pixels, smooth load and spin. */
  renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 760 ? 1.5 : 1.75));
  canvas.addEventListener("webglcontextlost", function(e){
    e.preventDefault(); globeFailed();
  });
  canvas.addEventListener("webglcontextrestored", function(){ renderer.setSize(innerWidth, innerHeight, false);
    document.body.classList.remove("globe-failed");
  });
  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.1, 100);
  camera.position.set(0, 0, 8.4);

  var R = 2.35;
  var globe = new THREE.Group();          /* on-screen position/scale */
  var spin = new THREE.Group();           /* planet rotation */
  globe.add(spin); scene.add(globe);
  spin.rotation.z = 0.14;

  function spriteTex(){
    var c = document.createElement("canvas"); c.width = c.height = 64;
    var g = c.getContext("2d");
    var grad = g.createRadialGradient(32,32,0,32,32,32);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.35, "rgba(255,255,255,.85)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad; g.fillRect(0,0,64,64);
    return new THREE.CanvasTexture(c);
  }
  var dotTex = spriteTex();
  function latLon(lat, lon, r){
    var phi = (90 - lat) * Math.PI / 180, theta = (lon + 180) * Math.PI / 180;
    return new THREE.Vector3(
      -r * Math.sin(phi) * Math.cos(theta),
       r * Math.cos(phi),
       r * Math.sin(phi) * Math.sin(theta));
  }

  /* Fixed scene lights: as the planet turns, the terminator
     (the light/shadow boundary) crosses its surface, as in reality. */
  var keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
  keyLight.position.set(-4, 2.5, 5); scene.add(keyLight);
  var rimLight = new THREE.DirectionalLight(0xc9c9c9, 1.5);
  rimLight.position.set(5, -1, -4); scene.add(rimLight);
  scene.add(new THREE.HemisphereLight(0xd8d8d8, 0x101010, 1.35));
  /* Dark core with a metallic sheen: hides the far side and takes
     the light, so the sphere reads as real volume. */
  spin.add(new THREE.Mesh(
    new THREE.SphereGeometry(R * 0.985, 48, 48),
    new THREE.MeshStandardMaterial({
      color: 0x0a0a0b, emissive: 0x030303, emissiveIntensity: 0.3, roughness: 0.62, metalness: 0.22,
      transparent: false, opacity: 1, depthWrite: true })
  ));
  /* Atmosphere: silver rim halo (fresnel), strongest at the
     sphere's outline, like the glow on the horizon. */
  var atmo = new THREE.Mesh(
    new THREE.SphereGeometry(R * 1.22, 48, 48),
    new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(0xc9c9c9) },
        uIntensity: { value: 0.42 }
      },
      vertexShader:
        "varying vec3 vNormal;" +
        "void main(){ vNormal = normalize(normalMatrix * normal);" +
        " gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader:
        "uniform vec3 uColor; uniform float uIntensity; varying vec3 vNormal;" +
        "void main(){ float rim = pow(0.68 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);" +
        " gl_FragColor = vec4(uColor, 1.0) * rim * uIntensity; }",
      side: THREE.BackSide, blending: THREE.AdditiveBlending,
      transparent: true, depthWrite: false })
  );
  globe.add(atmo);

  /* Faint lat/lon graticule */
  (function graticule(){
    var pts = [];
    for (var lat = -60; lat <= 60; lat += 20)
      for (var lon = -180; lon < 180; lon += 4){
        pts.push(latLon(lat, lon, R * 1.002), latLon(lat, lon + 4, R * 1.002));
      }
    for (var lon2 = -180; lon2 < 180; lon2 += 20)
      for (var lat2 = -80; lat2 < 80; lat2 += 4){
        pts.push(latLon(lat2, lon2, R * 1.002), latLon(lat2 + 4, lon2, R * 1.002));
      }
    var geo = new THREE.BufferGeometry().setFromPoints(pts);
    spin.add(new THREE.LineSegments(geo, new THREE.LineBasicMaterial({
      color: 0xd9d9d9, transparent: true, opacity: 0.07 })));
  })();

  /* Esfera inmediata mientras carga el mapa; luego los continentes entran encima. */
  var placeholder = null, placeholderMat = null, landPoints = null, landFade = 0;
  (function placeholderSphere(){
    var n = 2400, pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
    var steel = new THREE.Color(0xc4c4c4), bright = new THREE.Color(0xf4f4f4), tc = new THREE.Color();
    for (var i = 0; i < n; i++){
      var y = 1 - (i / (n - 1)) * 2, rad = Math.sqrt(Math.max(0, 1 - y * y));
      var th = i * 2.39996;
      pos[i*3] = Math.cos(th) * rad * R;
      pos[i*3+1] = y * R;
      pos[i*3+2] = Math.sin(th) * rad * R;
      tc.copy(steel).lerp(bright, Math.random() * 0.7);
      col[i*3] = tc.r; col[i*3+1] = tc.g; col[i*3+2] = tc.b;
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    placeholderMat = new THREE.PointsMaterial({
      size: 0.045, map: dotTex, vertexColors: true, transparent: true,
      opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending });
    placeholder = new THREE.Points(geo, placeholderMat);
    spin.add(placeholder);
  })();

  /* Particle continents from the map */
  var landMat = new THREE.PointsMaterial({
    size: 0.052, map: dotTex, vertexColors: true, transparent: true,
    opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true });
  function buildLand(img){var rows=['....####....#########...###.....#.......#############################...','..########..##########..####....#.....#######################.','..########..##########..####....#.....#######################.','.#########..##########..##......#.....#######################.','.#########..##########..#.......#.....#######################.','..#######...##########............#######################...','...######...##########............#######################...','....#######.#########.............#####################..#..','....################.............##################...##..','.....################............##################...#...','......################...........#################........','.......##### #######..............#####################..#....','........################..........###################..#.....','.........### ####..................##################..#......','..........## ###.................#################...##.....','................########.................##########.######.....','..................########................########...#######....','..................########................########.#..######....','.................#########................########.#...#####....','.................#########.................########.#..########..','..................########.................########.#..########..','..................#######..................######......########..','..................######...................#####.......#######..','..................#####....................##..........######.#.','..................####.....................................#.#..','..................###......................................#....','..................##................................................','..................#.................................................'];var pos=[],col=[],silver=new THREE.Color(0xc9c9c9),white=new THREE.Color(0xffffff),tmp=new THREE.Color();for(var ri=0;ri<rows.length;ri++){var lat0=77.5-ri*5,row=rows[ri];for(var ci=0;ci<row.length;ci++){if(row[ci]!=='#')continue;var lon0=-177.5+ci*5;for(var n=0;n<20;n++){var p=latLon(lat0+(Math.random()-0.5)*4.6,lon0+(Math.random()-0.5)*4.6,R*(1.018+Math.random()*0.012));pos.push(p.x,p.y,p.z);tmp.copy(silver).lerp(white,0.25+Math.random()*0.65);col.push(tmp.r,tmp.g,tmp.b);}}}var geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));landPoints=new THREE.Points(geo,landMat);landPoints.renderOrder=4;spin.add(landPoints);} function buildLandOld(img){var w=720,h=Math.round(720*img.height/img.width),c=document.createElement('canvas');c.width=w;c.height=h;var g=c.getContext('2d');g.drawImage(img,0,0,w,h);var d=g.getImageData(0,0,w,h).data,step=2,gw=Math.ceil(w/step),gh=Math.ceil(h/step),edge=new Uint8Array(gw*gh),seen=new Uint8Array(gw*gh),gx,gy,x,y,i,r,gg,b,bright;for(gy=0;gy<gh;gy++)for(gx=0;gx<gw;gx++){x=Math.min(w-1,gx*step);y=Math.min(h-1,gy*step);i=(y*w+x)*4;r=d[i];gg=d[i+1];b=d[i+2];bright=Math.max(r,gg,b);if(bright>66&&bright-Math.min(r,gg,b)>20)edge[gy*gw+gx]=1;}for(var pass=0;pass<3;pass++){var src=edge.slice();for(gy=1;gy<gh-1;gy++)for(gx=1;gx<gw-1;gx++){var q=gy*gw+gx;if(src[q-1]||src[q+1]||src[q-gw]||src[q+gw])edge[q]=1;}} var stack=[];function seed(sx,sy){var k=sy*gw+sx;if(!edge[k]&&!seen[k]){seen[k]=1;stack.push(k);}}for(gx=0;gx<gw;gx++){seed(gx,0);seed(gx,gh-1);}for(gy=0;gy<gh;gy++){seed(0,gy);seed(gw-1,gy);}while(stack.length){var k=stack.pop(),kx=k%gw,ky=(k-kx)/gw;if(kx>0)seed(kx-1,ky);if(kx<gw-1)seed(kx+1,ky);if(ky>0)seed(kx,ky-1);if(ky<gh-1)seed(kx,ky+1);}var pos=[],col=[],silver=new THREE.Color(0xc9c9c9),white=new THREE.Color(0xffffff),tmp=new THREE.Color();for(gy=0;gy<gh;gy++)for(gx=0;gx<gw;gx++){var kk=gy*gw+gx;if(seen[kk]&&!edge[kk])continue;if(Math.random()<0.2)continue;x=gx*step;y=gy*step;var u=(x/w-0.01)/0.96,v=(y/h-0.04)/0.8;if(u<0||u>1||v<0||v>1)continue;var lon=u*360-180,lat=90-v*180;if(lat<-62||lat>80)continue;var p=latLon(lat,lon,R*(1.018+Math.random()*0.012));pos.push(p.x,p.y,p.z);tmp.copy(silver).lerp(white,0.45);col.push(tmp.r,tmp.g,tmp.b);}var geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(col,3));landPoints=new THREE.Points(geo,landMat);landPoints.renderOrder=4;spin.add(landPoints);landReady=true;} function buildLandEdges(img){
    var w = 720, h = Math.round(w * img.height / img.width);
    var c = document.createElement("canvas"); c.width = w; c.height = h;
    var g = c.getContext("2d"); g.drawImage(img, 0, 0, w, h);
    var data;
    try { data = g.getImageData(0, 0, w, h).data; } catch(e){ return fallbackLand(); }
    var pos = [], col = [], silver = new THREE.Color(0xd8d8d8), white = new THREE.Color(0xffffff),
        node = new THREE.Color(0xffffff), tmp = new THREE.Color();
    for (var y = 0; y < h; y += 2) for (var x = 0; x < w; x += 2){
      var i = (y * w + x) * 4, r = data[i], gg = data[i+1], b = data[i+2];
      var bright = Math.max(r, gg, b);
      if (bright < 74) continue; if (bright < 110 && Math.max(r, gg, b) - Math.min(r, gg, b) < 16) continue;
      if (Math.random() < 0.16) continue;
      var u = (x / w - 0.01) / 0.96, v = (y / h - 0.04) / 0.80; if (u < 0 || u > 1 || v < 0 || v > 1) continue; var lon = u * 360 - 180, lat = 90 - v * 180;
      if (lat < -62 || lat > 84) continue;
      var p = latLon(lat + (Math.random()-0.5)*0.7, lon + (Math.random()-0.5)*0.7,
                     R * (1.018 + Math.random() * 0.012));
      pos.push(p.x, p.y, p.z);
      if (r > b * 1.18) tmp.copy(node).lerp(white, Math.random() * 0.25);
      else tmp.copy(silver).lerp(white, 0.12 + Math.min(1, bright / 255) * 0.72);
      col.push(tmp.r, tmp.g, tmp.b);
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    landPoints = new THREE.Points(geo, landMat); landPoints.renderOrder = 4;
    landMat.opacity = 0;               /* fades in over the placeholder sphere */
    spin.add(landPoints);
  }
  function fallbackLand(){
    var pos = [], col = [], silver = new THREE.Color(0xc4c4c4), node = new THREE.Color(0xffffff);
    for (var i = 0; i < 6000; i++){
      var v = new THREE.Vector3().randomDirection().multiplyScalar(R);
      pos.push(v.x, v.y, v.z);
      var c = v.x > R * 0.4 ? node : silver; col.push(c.r, c.g, c.b);
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
    landPoints = new THREE.Points(geo, landMat); landPoints.renderOrder = 4;
    landMat.opacity = 0;
    spin.add(landPoints);
  }
  /* Map load with pre-decoding and one retry: if the network
     fails twice, the fallback sphere takes over. */
  (function loadMap(attempt){
    var img = new Image();
    img.onload = function(){
      if (img.decode)
        img.decode().then(function(){ buildLand(img); },
                          function(){ buildLand(img); });
      else buildLand(img);
    };
    img.onerror = function(){
      if (attempt < 1) setTimeout(function(){ loadMap(attempt + 1); }, 700);
      else fallbackLand();
    };
    img.src = "assets/earth-map.jpg";
  })(0);

  /* Orbital HUD rings */
  var rings = [];
  [[R*1.24, 0xd9d9d9, 0.55, 1.25, 0.25], [R*1.34, 0xc9c9c9, 0.55, 1.45, -0.4], [R*1.44, 0xf4f4f4, 0.32, 1.1, 0.7]]
  .forEach(function(cfg){
    var pts = [];
    for (var a = 0; a <= 128; a++){
      var t = a / 128 * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(t) * cfg[0], Math.sin(t) * cfg[0], 0));
    }
    var ring = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineDashedMaterial({ color: cfg[1], transparent: true, opacity: cfg[2], dashSize: 0.32, gapSize: 0.18 }));
    ring.computeLineDistances();
    ring.rotation.x = cfg[3]; ring.rotation.y = cfg[4];
    globe.add(ring); rings.push(ring);
  });

  /* City markers + connection arcs */
  var cities = [
    { n:"North America", lat:39.83, lon:-98.58 },
    { n:"Caracas", lat:10.48, lon:-66.90 }, { n:"Madrid", lat:40.42, lon:-3.70 },
    { n:"Moscow", lat:55.75, lon:37.62 }, { n:"Beijing", lat:39.90, lon:116.40 },
    { n:"Sydney", lat:-33.87, lon:151.21 }, { n:"London", lat:51.51, lon:-0.13 },
    { n:"Mexico City", lat:19.43, lon:-99.13 }
  ];
  document.getElementById("hudSignals").textContent = (cities.length - 1) + " " + t("nodes");
  var markers = [];
  cities.forEach(function(city){
    var p = latLon(city.lat, city.lon, R * 1.02);
    var m = new THREE.Sprite(new THREE.SpriteMaterial({
      map: dotTex, color: 0xc9c9c9,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    m.position.copy(p); m.scale.setScalar(0.17);
    m.userData = { base: m.scale.x, phase: Math.random() * 6.28 };
    spin.add(m); markers.push(m);
  });
  var arcs = [];
  [[0,2],[0,1],[0,7],[2,3],[3,4],[4,5],[2,6],[6,3]].forEach(function(pair, idx){
    var a = latLon(cities[pair[0]].lat, cities[pair[0]].lon, R * 1.02);
    var b = latLon(cities[pair[1]].lat, cities[pair[1]].lon, R * 1.02);
    var mid = a.clone().add(b).multiplyScalar(0.5).normalize()
      .multiplyScalar(R * (1.25 + a.distanceTo(b) * 0.16));
    var curve = new THREE.QuadraticBezierCurve3(a, mid, b);
    var line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(curve.getPoints(64)),
      new THREE.LineBasicMaterial({ color: idx % 3 === 0 ? 0xc9c9c9 : 0xd9d9d9, transparent: true, opacity: 0.42 }));
    spin.add(line);
    var pulse = new THREE.Sprite(new THREE.SpriteMaterial({
      map: dotTex, color: 0xf4f4f4, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    pulse.scale.setScalar(0.16); spin.add(pulse);
    arcs.push({ curve: curve, pulse: pulse, off: Math.random() });
  });

  /* Silver dust drifting apart toward the east */
  var QUALITY = (innerWidth < 760 || (navigator.hardwareConcurrency || 8) <= 4) ? 0.62 : 1;
  var dustN = Math.round(650 * QUALITY), dustPos = new Float32Array(dustN * 3), dustVel = [];
  function resetDust(i){
    var lat = (Math.random() - 0.5) * 110, lon = 40 + Math.random() * 130;
    var p = latLon(lat, lon, R * (1.02 + Math.random() * 0.25));
    dustPos[i*3] = p.x; dustPos[i*3+1] = p.y; dustPos[i*3+2] = p.z;
    dustVel[i] = p.clone().normalize().multiplyScalar(0.0016 + Math.random() * 0.004);
  }
  for (var di = 0; di < dustN; di++) resetDust(di);
  var dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  var dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({
    size: 0.052, map: dotTex, color: 0xc9c9c9, transparent: true, opacity: 0.9,
    depthWrite: false, blending: THREE.AdditiveBlending }));
  spin.add(dust);

  /* Horizon: data particles spiralling down to the surface. The
     globe acts as the horizon: information enters and is encoded. */
  var infallN = Math.round(460 * QUALITY);
  var infallPos = new Float32Array(infallN * 3);
  var infallCol = new Float32Array(infallN * 3);
  var infall = [];
  var cSilver = new THREE.Color(0xe2e2e2), cWhite = new THREE.Color(0xffffff), cTmp = new THREE.Color();
  function resetInfall(i, anywhere){
    infall[i] = {
      a: Math.random() * Math.PI * 2,
      r: R * (anywhere ? 1.06 + Math.random() * 1.55 : 2.15 + Math.random() * 0.75),
      sp: 0.75 + Math.random() * 0.7,
      z: (Math.random() - 0.5) * 0.22
    };
  }
  function placeInfall(i){
    var q = infall[i];
    infallPos[i*3] = Math.cos(q.a) * q.r;
    infallPos[i*3+1] = Math.sin(q.a) * q.r;
    infallPos[i*3+2] = q.z * (q.r / R);
  }
  for (var ii = 0; ii < infallN; ii++){
    resetInfall(ii, true); placeInfall(ii);
    cTmp.copy(Math.random() < 0.55 ? cSilver : cWhite);
    infallCol[ii*3] = cTmp.r; infallCol[ii*3+1] = cTmp.g; infallCol[ii*3+2] = cTmp.b;
  }
  var infallGeo = new THREE.BufferGeometry();
  infallGeo.setAttribute("position", new THREE.BufferAttribute(infallPos, 3));
  infallGeo.setAttribute("color", new THREE.BufferAttribute(infallCol, 3));
  var infallPts = new THREE.Points(infallGeo, new THREE.PointsMaterial({
    size: 0.072, map: dotTex, vertexColors: true, transparent: true, opacity: 0.95,
    depthWrite: false, blending: THREE.AdditiveBlending }));
  var infallGroup = new THREE.Group();
  infallGroup.rotation.x = 1.18;   /* disk plane, like the CSS rings */
  infallGroup.rotation.z = -0.24;
  infallGroup.add(infallPts);
  globe.add(infallGroup);

  /* Output beam: decisions emerge from the pole, like a jet of
     light. Data enters through the disk, decisions leave by the beam. */
  var beamMats = [], beamFade = 1;
  var gradCanvas = document.createElement("canvas");
  gradCanvas.width = 2; gradCanvas.height = 128;
  var gg2 = gradCanvas.getContext("2d");
  var beamGrad = gg2.createLinearGradient(0, 0, 0, 128);
  beamGrad.addColorStop(0, "rgba(255,255,255,0)");
  beamGrad.addColorStop(0.45, "rgba(255,255,255,.16)");
  beamGrad.addColorStop(1, "rgba(255,255,255,1)");
  gg2.fillStyle = beamGrad; gg2.fillRect(0, 0, 2, 128);
  var beamTex = new THREE.CanvasTexture(gradCanvas);
  function beamMesh(rTop, rBottom, h, opacity, color){
    var mat = new THREE.MeshBasicMaterial({
      color: color, transparent: true, opacity: opacity, alphaMap: beamTex,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    beamMats.push({ mat: mat, base: opacity });
    var mesh = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBottom, h, 32, 1, true), mat);
    mesh.position.y = R * 0.86 + h / 2;
    globe.add(mesh);
  }
  beamMesh(0.04, 0.27, 1.95, 0.15, 0xc9c9c9);
  beamMesh(0.015, 0.11, 2.1, 0.30, 0xececec);
  var beamGlow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: dotTex, color: 0xf7f7f7, transparent: true, opacity: 0.85,
    depthWrite: false, blending: THREE.AdditiveBlending }));
  beamGlow.position.y = R * 0.99; beamGlow.scale.setScalar(0.95);
  beamMats.push({ mat: beamGlow.material, base: 0.85 });
  globe.add(beamGlow);
  var beamN = Math.round(90 * QUALITY), beamPos = new Float32Array(beamN * 3), beamP = [];
  for (var bi = 0; bi < beamN; bi++)
    beamP.push({ u: Math.random(), a: Math.random() * Math.PI * 2, rr: Math.random(),
                 sp: 0.10 + Math.random() * 0.16 });
  function placeBeam(i){
    var q = beamP[i], rad = ((1 - q.u) * 0.17 + 0.02) * q.rr;
    beamPos[i*3] = Math.cos(q.a) * rad;
    beamPos[i*3+1] = R * 0.9 + q.u * 2.0;
    beamPos[i*3+2] = Math.sin(q.a) * rad;
  }
  for (var bj = 0; bj < beamN; bj++) placeBeam(bj);
  var beamGeo = new THREE.BufferGeometry();
  beamGeo.setAttribute("position", new THREE.BufferAttribute(beamPos, 3));
  var beamPtsMat = new THREE.PointsMaterial({
    size: 0.052, map: dotTex, color: 0xd9d9d9, transparent: true, opacity: 0.75,
    depthWrite: false, blending: THREE.AdditiveBlending });
  beamMats.push({ mat: beamPtsMat, base: 0.75 });
  globe.add(new THREE.Points(beamGeo, beamPtsMat));

  /* Campo de estrellas en tres profundidades para el parallax. */
  var farStars, midStars, fgDust;
  (function stars(){
    function layer(n, spreadX, spreadY, zMin, zMax, size, color, opacity){
      var pos = new Float32Array(n * 3);
      for (var i = 0; i < n; i++){
        pos[i*3] = (Math.random() - 0.5) * spreadX;
        pos[i*3+1] = (Math.random() - 0.5) * spreadY;
        pos[i*3+2] = zMin + Math.random() * (zMax - zMin);
      }
      var geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      var pts = new THREE.Points(geo, new THREE.PointsMaterial({
        size: size, map: dotTex, color: color, transparent: true, opacity: opacity,
        depthWrite: false, blending: THREE.AdditiveBlending }));
      scene.add(pts);
      return pts;
    }
    farStars = layer(Math.round(700 * QUALITY), 38, 22, -16, -9, 0.05, 0xd9d9d9, 0.55);
    midStars = layer(Math.round(420 * QUALITY), 30, 18, -7, -3.5, 0.07, 0xf2f2f2, 0.8);
    fgDust = layer(Math.round(90 * QUALITY), 17, 10, 2.4, 4.6, 0.34, 0xe2e2e2, 0.13);
  })();

  /* Interaction: drag to rotate + parallax */
  var targetRotY = -0.5, targetRotX = 0.32, velY = 0, dragging = false, lastX = 0, lastY = 0;
  var mouseX = 0, mouseY = 0;
  zone.addEventListener("pointerdown", function(e){
    dragging = true; lastX = e.clientX; lastY = e.clientY;
    zone.setPointerCapture(e.pointerId);
  });
  zone.addEventListener("pointermove", function(e){
    if (!dragging) return;
    var dx = e.clientX - lastX, dy = e.clientY - lastY;
    lastX = e.clientX; lastY = e.clientY;
    targetRotY += dx * 0.005; velY = dx * 0.005;
    targetRotX = Math.max(-0.7, Math.min(0.95, targetRotX + dy * 0.003));
  });
  ["pointerup", "pointercancel"].forEach(function(ev){
    zone.addEventListener(ev, function(){ dragging = false; });
  });
  addEventListener("pointermove", function(e){
    mouseX = (e.clientX / innerWidth - 0.5) * 2;
    mouseY = (e.clientY / innerHeight - 0.5) * 2;
  }, { passive: true });

  var startTime = performance.now(), lastT = 0, globePlaced = false;
  var expModalEl = document.getElementById("expModal");
  function resize(){
    renderer.setSize(innerWidth, innerHeight);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
  }
  addEventListener("resize", resize); resize();

  function frame(){
    requestAnimationFrame(frame);
    if (expModalEl && !expModalEl.hidden) return;  /* don't burn GPU behind the modal */
    var t = (performance.now() - startTime) / 1000;
    var dt = Math.min(0.05, Math.max(0.001, t - lastT)); lastT = t;
    function damp(rate){ return 1 - Math.pow(1 - rate, dt * 60); }
    var boost = pulseBoost;

    if (!dragging){
      targetRotY += velY; velY *= 0.94;
      if (!REDUCED) targetRotY += 0.0016;
    }
    spin.rotation.y += (targetRotY - spin.rotation.y) * damp(0.06);
    spin.rotation.x += (targetRotX - spin.rotation.x) * damp(0.06);

    rings.forEach(function(ring, i){
      ring.rotation.z += (REDUCED ? 0 : 0.0009) * (i % 2 ? -1 : 1) * boost;
    });
    markers.forEach(function(m){
      var s = m.userData.base * (1 + Math.sin(t * 2.6 * boost + m.userData.phase) * 0.45);
      m.scale.setScalar(s);
    });
    arcs.forEach(function(arc){
      var u = (t * 0.07 * boost + arc.off) % 1;
      arc.pulse.position.copy(arc.curve.getPoint(u));
      arc.pulse.material.opacity = Math.sin(u * Math.PI);
    });
    if (!REDUCED){
      for (var i = 0; i < dustN; i++){
        dustPos[i*3] += dustVel[i].x; dustPos[i*3+1] += dustVel[i].y; dustPos[i*3+2] += dustVel[i].z;
        var d2 = dustPos[i*3]*dustPos[i*3] + dustPos[i*3+1]*dustPos[i*3+1] + dustPos[i*3+2]*dustPos[i*3+2];
        if (d2 > Math.pow(R * 1.75, 2)) resetDust(i);
      }
      dustGeo.attributes.position.needsUpdate = true;
      for (var fi = 0; fi < infallN; fi++){
        var fq = infall[fi];
        fq.a += (0.010 + 0.030 * (R / fq.r)) * fq.sp * boost;
        fq.r -= (0.0045 + 0.010 * (R / fq.r)) * fq.sp;
        if (fq.r < R * 1.03) resetInfall(fi, false);
        placeInfall(fi);
      }
      infallGeo.attributes.position.needsUpdate = true;
      for (var bk = 0; bk < beamN; bk++){
        beamP[bk].u += beamP[bk].sp * 0.016 * boost;
        if (beamP[bk].u > 1){ beamP[bk].u = 0; beamP[bk].a = Math.random() * Math.PI * 2; }
        placeBeam(bk);
      }
      beamGeo.attributes.position.needsUpdate = true;
    }
    var beamPulse = REDUCED ? 1 : 0.88 + Math.sin(t * 2.2) * 0.12;
    beamMats.forEach(function(bm){ bm.mat.opacity = bm.base * beamFade * beamPulse; });
    beamGlow.scale.setScalar(0.95 * (REDUCED ? 1 : 1 + Math.sin(t * 2.2) * 0.10));

    /* The globe lives in its hero zone; scrolling down, it retreats aside */
    var rect = zone.getBoundingClientRect();
    var visH = 2 * Math.tan(camera.fov * Math.PI / 360) * camera.position.z;
    var pxPerWorld = innerHeight / visH;
    var tx, ty, ts;
    var inHero = rect.bottom > innerHeight * 0.32;
    beamFade += ((inHero ? (innerWidth < 760 ? 0.5 : 1) : 0.22) - beamFade) * damp(0.05);
    if (inHero){
      tx = (rect.left + rect.width / 2 - innerWidth / 2) / pxPerWorld;
      ty = -(rect.top + rect.height / 2 - innerHeight / 2) / pxPerWorld;
      ts = Math.min(rect.width, rect.height) * (innerWidth < 760 ? 0.335 : 0.40) / (R * pxPerWorld);
    } else {
      tx = innerWidth > 760 ? 3.1 : 1.5; ty = -1.15; ts = innerWidth > 760 ? 0.82 : 0.6;
    }
    ts = Math.max(0.42, Math.min(1.25, ts));
    if (!globePlaced){
      /* First frame: the globe is born in place at final size,
         never sweeping giant across the text while it settles. */
      globe.position.set(tx, ty, 0);
      globe.scale.setScalar(ts);
      globePlaced = true;
    } else {
      globe.position.x += (tx - globe.position.x) * damp(0.07);
      globe.position.y += (ty - globe.position.y) * damp(0.07);
      globe.scale.setScalar(globe.scale.x + (ts - globe.scale.x) * damp(0.07));
    }
    atmo.material.uniforms.uIntensity.value = 0.24 + Math.sin(t * 1.4) * 0.04;

    /* Crossfade from the instant sphere to the real continents */
    if (landPoints && landFade < 1){
      landFade = Math.min(1, landFade + 0.022 * dt * 60);
      landMat.opacity = landFade;
      if (placeholderMat) placeholderMat.opacity = 0.5 * (1 - landFade);
      if (landFade >= 1 && placeholder) placeholder.visible = false;
    }

    /* Cámara viva: sigue el cursor/giroscopio con inercia. */
    var view = window.__view || { x: mouseX, y: mouseY };
    camera.position.x += (view.x * 0.62 - camera.position.x) * damp(0.04);
    camera.position.y += (-view.y * 0.4 - camera.position.y) * damp(0.04);
    camera.position.z += ((dragging ? 7.75 : 8.4) - camera.position.z) * damp(0.05);
    camera.lookAt(globe.position.x * 0.45, globe.position.y * 0.45, 0);
    if (farStars){
      farStars.position.x = -view.x * 0.2;  farStars.position.y = view.y * 0.12;
      midStars.position.x = -view.x * 0.5;  midStars.position.y = view.y * 0.3;
      fgDust.position.x = -view.x * 1.15;   fgDust.position.y = view.y * 0.7;
      if (!REDUCED) fgDust.rotation.z = t * 0.004;
    }
    /* Axis tilt follows drag velocity */
    spin.rotation.z += ((0.14 + Math.max(-0.13, Math.min(0.13, velY * 2.4))) - spin.rotation.z) * damp(0.06);

    renderer.render(scene, camera);
    if (!window.__globeReady) window.__globeReady = true;
  }
  frame();
  }
  if (window.THREE) initGlobe();
  else {
    /* Fallback: if the local Three.js did not load, fetch it from
       CDN; if that fails too, the static silver sphere remains. */
    var s = document.createElement("script");
    s.src = "https://unpkg.com/three@0.158.0/build/three.min.js";
    s.onload = function(){ if (window.THREE) initGlobe(); else globeFailed(); };
    s.onerror = globeFailed;
    document.head.appendChild(s);
    setTimeout(function(){
      if (!window.__globeReady && !window.THREE) globeFailed();
    }, 4500);
  }
})();
