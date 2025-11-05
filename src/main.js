import './style.css'

import * as THREE from 'three' 
import { addDefaultMeshes } from './addDefaultMeshes'

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000)
camera.position.set(0,0,5)
const renderer = new THREE.WebGLRenderer({ antialias: true})

const meshes = {}

const clock = new THREE.Clock() //timer

init() //calling init outside of init function

function init(){
  //setup function
  renderer.setSize(window.innerWidth, window.innerHeight) //calculates what's going to be in our physical computer screen - needs to know the screen size
  document.body.appendChild(renderer.domElement) // telling us our website body - eg.) "put the image we create in the website"
  
  //add our meshes into our container then add to scene
  meshes.default = addDefaultMeshes()
  meshes.copy = addDefaultMeshes()
  meshes.copy2 = addDefaultMeshes()
  meshes.copy3 = addDefaultMeshes()

  meshes.copy.position.x = 2
  meshes.copy2.position.y = -2
  meshes.copy3.position.y = 1

  
  //add to scene
  scene.add (meshes.default)
  scene.add (meshes.copy)
  scene.add (meshes.copy2)
  scene.add (meshes.copy3)

  animate() // calls animate
}

function animate(){
  meshes.default.position.x = Math.sin(clock.getElapsedTime())
  meshes.default.position.y = Math.cos(clock.getElapsedTime())

  meshes.copy.position.x = Math.sin(clock.getElapsedTime()) * 4
  meshes.copy.position.y = Math.cos(clock.getElapsedTime()) * 4

  meshes.copy2.position.x = Math.sin(clock.getElapsedTime()) * 2.5
  meshes.copy2.position.y = Math.cos(clock.getElapsedTime()) * 2.5

  meshes.copy3.position.x = Math.sin(clock.getElapsedTime()) * 1.5
  meshes.copy3.position.y = Math.cos(clock.getElapsedTime()) * 1.5

  requestAnimationFrame(animate) //requests animation frame every single frame
  renderer.render(scene,camera) //renderer to take in our scene
}