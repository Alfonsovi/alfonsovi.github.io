/* Parallax 3D: cursor o giroscopio mueven el punto de vista. */
(function(){
  var view = window.__view = { x: 0, y: 0, tx: 0, ty: 0 };
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var root = document.documentElement.style;
  addEventListener("pointermove", function(e){
    if (e.pointerType === "touch") return;
    view.tx = (e.clientX / innerWidth - 0.5) * 2;
    view.ty = (e.clientY / innerHeight - 0.5) * 2;
  }, { passive: true });
  /* Gyroscope: the first reading sets neutral; the delta rules after. */
  var base = null;
  function onTilt(e){
    if (e.gamma === null || e.beta === null) return;
    if (!base) base = { g: e.gamma, b: e.beta };
    view.tx = Math.max(-1, Math.min(1, (e.gamma - base.g) / 26));
    view.ty = Math.max(-1, Math.min(1, (e.beta - base.b) / 26));
  }
  if (window.DeviceOrientationEvent && !DeviceOrientationEvent.requestPermission)
    addEventListener("deviceorientation", onTilt, { passive: true });
  var zone = document.getElementById("globeZone");
  if (zone) zone.addEventListener("pointerdown", function askGyro(){
    zone.removeEventListener("pointerdown", askGyro);
    if (window.DeviceOrientationEvent && DeviceOrientationEvent.requestPermission)
      DeviceOrientationEvent.requestPermission().then(function(r){
        if (r === "granted") addEventListener("deviceorientation", onTilt, { passive: true });
      }).catch(function(){});
  });
  (function drift(){
    requestAnimationFrame(drift);
    view.x += (view.tx - view.x) * 0.045;   /* inertia: the camera floats */
    view.y += (view.ty - view.y) * 0.045;
    root.setProperty("--bgx", (-view.x * 5).toFixed(2) + "px");
    root.setProperty("--bgy", (-view.y * 4).toFixed(2) + "px");
    root.setProperty("--mgx", (-view.x * 10).toFixed(2) + "px");
    root.setProperty("--mgy", (-view.y * 7).toFixed(2) + "px");
    root.setProperty("--fgx", (-view.x * 18).toFixed(2) + "px");
    root.setProperty("--fgy", (-view.y * 12).toFixed(2) + "px");
    root.setProperty("--fgx2", (-view.x * 8).toFixed(2) + "px");
    root.setProperty("--fgy2", (-view.y * 6).toFixed(2) + "px");
  })();
})();
