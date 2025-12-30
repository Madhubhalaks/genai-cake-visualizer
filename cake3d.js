// cake3d.js

import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.156.1/build/three.module.js";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.156.1/examples/jsm/controls/OrbitControls.js";

export function init3DViewer(colorUrl, depthUrl) {
  const container = document.getElementById("threeContainer");
  container.innerHTML = ""; // clear previous scene

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
  camera.position.set(0, 0, 2);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setClearColor(0xfdf2e9);
  container.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;
  controls.enablePan = true;
  controls.minDistance = 0.5;
  controls.maxDistance = 5;

  const light = new THREE.DirectionalLight(0xffffff, 1.2);
  light.position.set(2, 2, 3);
  scene.add(light);
  scene.add(new THREE.AmbientLight(0xffffff, 0.4));

  const loader = new THREE.TextureLoader();

  Promise.all([
    loader.loadAsync(colorUrl),
    loader.loadAsync(depthUrl)
  ]).then(([colorTex, depthTex]) => {
    const width = 1.5, height = 1.5;
    const geometry = new THREE.PlaneGeometry(width, height, 256, 256);
    const material = new THREE.MeshStandardMaterial({
      map: colorTex,
      displacementMap: depthTex,
      displacementScale: 0.3,
      metalness: 0.2,
      roughness: 0.7,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    function animate() {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    }
    animate();
  });
}
