import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// renderer
const canvas = document.querySelector("#three-canvas")
const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
})
renderer.setSize( window.innerWidth, window.innerHeight );
renderer.setPixelRatio(window.devicePixelRatio > 1 ? 2 : 1)
renderer.shadowMap.enabled = true

// scene
const scene = new THREE.Scene()
scene.background = new THREE.Color("rgb(0, 0, 255)")

//camera
const camera = new THREE.PerspectiveCamera(
    60, // fov
    window.innerWidth / window.innerHeight, //aspect
    0.1, // near 
    1000 //far
);
// camera.position.x = -1;
// camera.position.y = 3;
// camera.position.z = 7;
camera.position.set(-3, 3, 7)
scene.add(camera)

// controls 
const controls = new OrbitControls( camera, renderer.domElement );

//light
const ambientLight = new THREE.AmbientLight("white", 1)
scene.add(ambientLight)

const directionalLight = new THREE.DirectionalLight("white", 3)
directionalLight.position.set(-3, 5, 1)
directionalLight.castShadow = true;
scene.add(directionalLight)

//Mesh
// const boxMesh = new THREE.Mesh(
//     new THREE.BoxGeometry(2, 2, 2), // geometry
//     // new THREE.MeshBasicMaterial({ color: "firebrick"}) // material
//     new THREE.MeshLambertMaterial({ 
//         color: "firebrick",
//         side: THREE.DoubleSide
//     }) // material
// );
// // scene.add(boxMesh);
// boxMesh.castShadow = true
// boxMesh.position.y = 1

const cylinderMesh = new THREE.Mesh(
    new THREE.CylinderGeometry( 1, 1, 2, 32 ),
    new THREE.MeshLambertMaterial({ 
        color: "firebrick",
        side: THREE.DoubleSide
    }) // material
)
cylinderMesh.castShadow = true;
cylinderMesh.position.y = 1

const groundMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 10), // geometry
    // new THREE.MeshBasicMaterial({ color: "#092e66"}) // material
    new THREE.MeshLambertMaterial({ 
        color: "#092e66",
        side: THREE.DoubleSide
    }) // material
);
// scene.add(groundMesh);
groundMesh.rotation.x = THREE.MathUtils.degToRad(-90)
groundMesh.receiveShadow = true
scene.add(cylinderMesh, groundMesh)

camera.lookAt(cylinderMesh.position)

//Draw
const clock = new THREE.Clock()
function draw() {
    // boxMesh.position.y += 0.01
    const delta = clock.getDelta()
    console.log(delta)
    cylinderMesh.position.y += delta
    if(cylinderMesh.position.y > 5){
        cylinderMesh.position.y = 0
    }
    controls.update()
    renderer.render(scene, camera)
renderer.setAnimationLoop(draw)
}

draw()

function setLayout() {
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize( window.innerWidth, window.innerHeight );
}

// events 
window.addEventListener("resize", setLayout)