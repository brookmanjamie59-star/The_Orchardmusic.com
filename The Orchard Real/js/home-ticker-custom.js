jQuery(function() {
  const canvasWidth = jQuery('#company-global-contr').width() + 5;
  const canvasHeight = jQuery('#company-global-contr').height() + 5;
  
  const N = 30;
  const gData = offices.map((item) => ({
    lat: item['latitude'],
    lng: item['longitude'],
    link: item['link'],
    city: item['city'],
  }));

  const Globe = new ThreeGlobe()
    .globeImageUrl(!globeImage ? 'https://unpkg.com/three-globe@2.27.2/example/img/earth-blue-marble.jpg' : globeImage)
    .htmlElementsData(gData)
    .htmlElement(d => {
      const el = document.createElement('a');
      el.href = d['link'];
      el.target = '_blank';
      el.className = "office-link " + d['city'].toLowerCase().replace(/ /g, '-');
      el.dataset.city = d['city'];
      return el;
    });

  const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
  directionalLight.position.set(2, 1, 1); // change light position to see the specularMap's effect

  // Setup renderer
  const renderers = [new THREE.WebGLRenderer(), new THREE.CSS2DRenderer()];
  renderers.forEach((r, idx) => {
    r.setSize(canvasWidth, canvasHeight);
    if (idx > 0) {
      // overlay additional on top of main renderer
      r.domElement.style.position = 'absolute';
      r.domElement.style.top = '0px';
      r.domElement.style.pointerEvents = 'none';
    }
    document.getElementById('company-global-contr').appendChild(r.domElement);
  });

  // Setup scene
  const scene = new THREE.Scene();
  scene.add(Globe);
  scene.add(new THREE.AmbientLight(0xdddddd));
  // scene.add(directionalLight);

  // Setup camera
  const camera = new THREE.PerspectiveCamera(60, canvasWidth / canvasHeight, 1, 1000);
  camera.position.z = 200;
  console.log(camera.rotation);

  // Add camera controls
  const tbControls = new THREE.OrbitControls(camera, renderers[0].domElement);
  tbControls.minDistance = 10;
  tbControls.rotateSpeed = 0.5;
  tbControls.enableDamping = true;
  tbControls.enableZoom = false;

  Globe.setPointOfView(camera.position, Globe.position);
  tbControls.addEventListener('change', () => Globe.setPointOfView(camera.position, Globe.position));
  tbControls.rotate(1.8);
  tbControls.rotateUp(0.5);
  tbControls.autoRotate = true;

  // Kick-off renderer
  (function animate() { // IIFE
    // Frame cycle
    tbControls.update();
    renderers.forEach(r => r.render(scene, camera));
    requestAnimationFrame(animate);
  })();
  
  setTimeout(function() {
    jQuery('#company-global-contr').removeClass('loading');
  }, 800);

  jQuery('#company-global-contr').click(function(){
    tbControls.autoRotate = false;
    tbControls.update();
  });
});