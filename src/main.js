import './style.css'

import * as THREE from 'three' 
import { addDefaultMeshes, addStandardMesh} from './addDefaultMeshes.js'
import { addLight } from './addLight.js'

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
camera.position.set(0,0,5)
const renderer = new THREE.WebGLRenderer({ antialias: true})

const meshes = {}
const lights = {}

const clock = new THREE.Clock() //timer

init() //calling init outside of init function

function init(){
  //setup function
  renderer.setSize(window.innerWidth, window.innerHeight) //calculates what's going to be in our physical computer screen - needs to know the screen size
  document.body.appendChild(renderer.domElement) // telling us our website body - eg.) "put the image we create in the website"
  
//add our meshes into our container then add to scene
  meshes.default = addDefaultMeshes({ xPos: -2 })
  meshes.standard = addStandardMesh({ xPos: 2 })
  
  lights.directional = addLight()

  //add to scene
  scene.add (meshes.default)
  scene.add (meshes.standard)
  scene.add (lights.directional)

  animate() // calls animate
}

function animate(){

  meshes.standard.rotation.x += 0.001
  meshes.standard.rotation.y += 0.01
  meshes.default.rotation.x -= 0.001
  meshes.default.rotation.y -= 0.02
  
  requestAnimationFrame(animate) //requests animation frame every single frame
  renderer.render(scene,camera) //renderer to take in our scene
}