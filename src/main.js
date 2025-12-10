import './style.css'

import * as THREE from 'three' 
import { addDefaultMeshes, addStandardMesh} from './addDefaultMeshes.js'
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

const clock = new THREE.Clock() // timer
const LoadingManager = manager () // creating new global variable

init() //calling init outside of init function

function init(){
  //setup function
  renderer.setSize(window.innerWidth, window.innerHeight) //calculates what's going to be in our physical computer screen - needs to know the screen size
  document.body.appendChild(renderer.domElement) // telling us our website body - eg.) "put the image we create in the website"
  
//add our meshes into our container then add to scene
  //meshes.default = addDefaultMeshes({ xPos: -2 })
  //meshes.standard = addStandardMesh({ xPos: 2 })
  
  lights.directional = addLight()

  //add to scene
  //scene.add (meshes.default)
  //scene.add (meshes.standard)
  scene.add (lights.directional)

  //interaction()
  instances()
  animate() // calls animate
}

// function interaction() {
// 	const leftButton = document.querySelector('.left')
// 	const rightButton = document.querySelector('.right')
// 	rightButton.addEventListener('click', () => {
// 		gsap.to(meshes.keycap.position, {
// 			x: 3,
// 			duration: 3,
// 			ease: 'power2.inOut',
// 		})
// 		gsap.to(meshes.keycap.scale, {
// 			x: 3,
// 			y: 0.2,
// 			z: 1.5,
// 			duration: 3,
// 			ease: 'power2.inOut',
// 		})
// 	})
// }

function instances(){
  const keycap = new Model({
    url: 'keycap.glb',
    name: 'keycap',
    scene: scene,
    meshes: meshes, 
    scale: new THREE.Vector3(0.2, 0.2, 0.2),
    position: new THREE.Vector3(0, -0.4, 3),
    animationState: true,
    mixers: mixers,
    replace: true,
    replaceURL: './gold.png',
    manager: LoadingManager,
  })
  keycap.init()
}


function animate(){

  const delta = clock.getDelta()
  for(const mixer of mixers) {
    mixer.update(delta)
  }

  if (meshes.keycap) {
    meshes.keycap.rotation.y += 0.01
  }

  // if (meshes.flower){ //cheap way to do it
  //   meshes.flower.rotation.y -= 0.01
  // } 

  //trying to rotate even before model is loaded
  //it's not as fast as animate code 

  //meshes.standard.rotation.x += 0.001
  //meshes.standard.rotation.y += 0.01
  //meshes.default.rotation.x -= 0.001
  //meshes.default.rotation.y -= 0.02
  
  requestAnimationFrame(animate) //requests animation frame every single frame
  renderer.render(scene,camera) //renderer to take in our scene
}