import * as THREE from 'three'

export const addDefaultMeshes = ({xPos=0, yPos = 0, zPos = 0} = {}) => {
    const geometry = new THREE.BoxGeometry(1,1,1)
    const material = new THREE.MeshBasicMaterial({color: 0xff0000})
    const mesh = new THREE.Mesh(geometry, material)
    mesh.position.set (xPos, yPos, zPos)
    return mesh // wherever I call this function, it returns (stored in a variable)
    // function: packet of code 
}

export const addStandardMesh = ({xPos=0, yPos=0, zPos=0} = {}) => {
    const geometry = new THREE.BoxGeometry(1,1,1)
    const material = new THREE.MeshStandardMaterial({
        color: 0xff00ff
})
    const mesh = new THREE.Mesh (geometry, material)
    mesh.position.set(xPos, yPos, zPos)
    return mesh
}

export const addLambertMesh = ({xPos=0, yPos=0, zPos=0} = {}) => {
    const geometry = new THREE.BoxGeometry(1,1,1)
    const material = new THREE.MeshLambertMaterial({
        color: 0x00ff00, // Green color
        emissive: 0x000000, // No glow by default
        emissiveIntensity: 0
    })
    const mesh = new THREE.Mesh(geometry, material)
    mesh.position.set(xPos, yPos, zPos)
    return mesh
}