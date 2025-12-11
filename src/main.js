import './style.css'

import * as THREE from 'three' 
import { addDefaultMeshes, addStandardMesh, addLambertMesh} from './addDefaultMeshes.js'
import { addLight } from './addLight.js'
import Model from './model'
import { manager } from './manager'
import gsap from 'gsap'
 
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
camera.position.set(0,0,5)
const renderer = new THREE.WebGLRenderer({ antialias: true})

const meshes = {}
const lights = {}
const mixers = [] //array
const key_sound = new Audio('key_sound.wav')
let isKeyPressed = false; // Track if key is currently pressed

const clock = new THREE.Clock() // timer
const LoadingManager = manager () // creating new global variable

// Load background texture with proper settings
const textureLoader = new THREE.TextureLoader()
textureLoader.load('hero.png', (texture) => {
  texture.colorSpace = THREE.SRGBColorSpace
  scene.background = texture
})

// Popup
const popup = document.getElementById('popup');
const closeBtn = document.getElementById('closePopup');

closeBtn.addEventListener('click', () => {
  popup.classList.add('hidden');
});

// Batman-style signal overlay
const signalOverlay = document.createElement('div');
signalOverlay.className = 'batman-signal hidden';
signalOverlay.innerHTML = `
  <div class="signal-content">
    <div class="signal-glow"></div>
    <div class="signal-text">
      <span class="ctrl-text">CONTROL</span>
      <span class="plus">+</span>
      <span class="create-text">CREATE</span>
    </div>
    <div class="signal-beam"></div>
  </div>
`;
document.body.appendChild(signalOverlay);

init()

function init(){
  renderer.setSize(window.innerWidth, window.innerHeight)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  document.body.appendChild(renderer.domElement)
  
  // Add ambient light for better visibility
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
  scene.add(ambientLight)
  
  lights.directional = addLight()
  scene.add(lights.directional)

  interaction()
  instances()
  animate()
}

function interaction() {
  let isPressed = false;
  
  window.addEventListener('keydown', (event) => {

    if (event.key === 'Control' && !isPressed) {
      isPressed = true;
      isKeyPressed = true; // Disable pulsing animation
      
      // Show Batman-style signal
      signalOverlay.classList.remove('hidden');
      
      if (meshes.key) {
        key_sound.play()
        
        // Press down animation - use actual current Y position
        gsap.to(meshes.key.position, {
          y: -0.5, // Move down from -0.4
          duration: 0.1,
          ease: 'power2.out',
        });
        
        // Animate text glow
        if (meshes.keyText) {
          gsap.to(meshes.keyText.material, {
            opacity: 1,
            duration: 0.1
          });
        }
      }
    }
  });
  
  window.addEventListener('keyup', (event) => {

    if (event.key === 'Control') {
      isPressed = false;
      isKeyPressed = false; // Re-enable pulsing animation
      
      // Hide Batman-style signal
      signalOverlay.classList.add('hidden');
      
      if (meshes.key) {
        // Release animation - return to original position
        gsap.to(meshes.key.position, {
          y: -0.4, 
          duration: 0.1,
          ease: 'power2.out',
        });
        
        // Fade text back
        if (meshes.keyText) {
          gsap.to(meshes.keyText.material, {
            opacity: 0.8,
            duration: 0.1
          });
        }
      }
    }
  });
}

// Function to create canvas texture with "ctrl" text
function createTextTexture(text) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  
  // Add subtle shadow for depth
  ctx.shadowColor = 'rgba(255, 255, 255, 0.5)';
  ctx.shadowBlur = 10;
  
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 100px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);
  
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// Function to add text plane on top of the key
function addTextToKey(keyMesh) {
  const textTexture = createTextTexture('ctrl');
  
  const textGeometry = new THREE.PlaneGeometry(0.6, 0.6);
  const textMaterial = new THREE.MeshBasicMaterial({ 
    map: textTexture,
    transparent: true,
    opacity: 0.8,
    side: THREE.DoubleSide
  });
  
  const textMesh = new THREE.Mesh(textGeometry, textMaterial);
  textMesh.position.set(0, 0.22, 0);
  textMesh.rotation.x = -Math.PI / 2;
  
  keyMesh.add(textMesh);
  meshes.keyText = textMesh; // Store reference for animation
}

// Add edge lighting/outline effect
function addOutlineEffect(mesh) {
  const edges = new THREE.EdgesGeometry(mesh.geometry, 15);
  const lineMaterial = new THREE.LineBasicMaterial({ 
    color: 0xffffff, // White outlines
    linewidth: 2,
    transparent: true,
    opacity: 0.5
  });
  const lineSegments = new THREE.LineSegments(edges, lineMaterial);
  mesh.add(lineSegments);
}

// Style the key with materials
function stylizeKey(mesh) {
  mesh.traverse((child) => {
    if (child.isMesh) {
      // Using MeshLambertMaterial
      child.material = new THREE.MeshLambertMaterial({ 
        color: 0x1a1f2e, // Dark blue-gray
        emissive: 0x000000, // Emissive color
        emissiveIntensity: 0.1 // Emissive glow
      });
      
      addOutlineEffect(child);
    }
  });
}

function instances(){
  const key = new Model({
    url: 'key.glb',
    name: 'key',
    scene: scene,
    meshes: meshes, 
    scale: new THREE.Vector3(0.14, 0.14, 0.14),
    position: new THREE.Vector3(-0.01, -0.4, 2.97),
    animationState: true,
    mixers: mixers,
    manager: LoadingManager,
  })
  key.init()
  
  const key_base = new Model({
    url: 'key_base.glb',
    name: 'key_base',
    scene: scene,
    meshes: meshes, 
    scale: new THREE.Vector3(0.14, 0.14, 0.14),
    position: new THREE.Vector3(-0.01, -0.4, 3),
    animationState: true,
    mixers: mixers,
    manager: LoadingManager,
  })
  key_base.init()
}

LoadingManager.onLoad = function() {
  if (meshes.key) {
    meshes.key.rotation.x = Math.PI / 7;
    stylizeKey(meshes.key);
    addTextToKey(meshes.key);
  }
  if (meshes.key_base) {
    meshes.key_base.rotation.x = Math.PI / 7;
    stylizeKey(meshes.key_base);
  }
}

function animate(){
  const delta = clock.getDelta()
  for(const mixer of mixers) {
    mixer.update(delta)
  }
  
  // Add subtle pulsing animation only when key is not pressed
  if (meshes.key && meshes.key_base && !isKeyPressed) {
    const time = clock.getElapsedTime();
    const pulseOffset = Math.sin(time * 1.5) * 0.015; // Subtle up/down movement
    
    // Only apply if not being animated by GSAP
    if (!gsap.isTweening(meshes.key.position)) {
      meshes.key.position.y = -0.4 + pulseOffset;
    }
    if (!gsap.isTweening(meshes.key_base.position)) {
      meshes.key_base.position.y = -0.4 + pulseOffset;
    }
  }
  
  requestAnimationFrame(animate)
  renderer.render(scene,camera)
}