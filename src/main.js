import * as THREE from 'three' 
import { addDefaultMeshes } from './addDefaultMeshes'

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
camera.position.set(0,0,5)
const renderer = new THREE.WebGLRenderer({ antialias: true})

const meshes = {}

init() //calling init outside of init function

function init(){
  //setup function
  renderer.setSize(window.innerWidth, window.innerHeight) //calculates what's going to be in our physical computer screen - needs to know the screen size
  document.body.appendChild(renderer.domElement) // telling us our website body - eg.) "put the image we create in the website"
  
  //add our meshes into our container then add to scene
  meshes.default = addDefaultMeshes()
  meshes.copy = addDefaultMeshes()
  meshes.copy2 = addDefaultMeshes()

  meshes.copy.position.x = 2
  meshes.copy.position.y = -2

  
  //add to scene
  scene.add (meshes.default)
  scene.add (meshes.copy)
  scene.add (meshes.copy2)

  animate() // calls animate
}

function animate(){
  meshes.default.position.y -= 0.1
  meshes.copy.position.x += 0.1
  meshes.copy2.position.x += 0.1

  requestAnimationFrame(animate) //requests animation frame every single frame
  renderer.render(scene,camera) //renderer to take in our scene
}