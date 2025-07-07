import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import "./style.css"
import gsap from 'gsap';
const scene = new THREE.Scene();


const geometry = new THREE.SphereGeometry(3, 64, 64);
const material = new THREE.MeshStandardMaterial({
     color: "#00ff83", 
     roughness: 0.5

});
const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

const light = new THREE.DirectionalLight(0xffffff, 0.5); 
light.position.set(0, 10, 10); 
light.intensity = 1.25
scene.add(light);


const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1 ,100);
camera.position.z = 20;
scene.add(camera);


const canvas = document.querySelector(".canvas");
const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(2)
renderer.render(scene, camera);

const controls = new OrbitControls(camera , canvas)
controls.enableDamping = true
controls.enablePan = false
controls.enableZoom = false
controls.autoRotate = true
controls.autoRotateSpeed = 5


window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth,window.innerHeight)
})

const animate = () => {
   controls.update()
   renderer.render(scene, camera)
   window.requestAnimationFrame(animate)
}

animate()
const tl = gsap.timeline({
    defaults : {
        duration: 1
    }
});

tl.fromTo(mesh.scale,{
    z:0,
    x:0,
    y:0
} ,
{
    z:1,
    x:1,
    y:1  
})

tl.fromTo("nav", {y:"-100%"},{y:"0%"})
tl.fromTo(".title",{opacity:0},{opacity:1})

let mousedown = false;
let rgb = [];
window.addEventListener('mousedown', () => {
    mousedown = true
})

window.addEventListener('mouseup', () => {
    mousedown = false
})

window.addEventListener('mousemove', (e) => {
   if(mousedown) {
    rgb = [Math.round((e.pageX / window.innerWidth) * 255),
          Math.round((e.pageY / window.innerHeight) * 255),
          150
    ] 

    let newColor = new THREE.Color(`rgb(${rgb.join(",")})`);
    gsap.to(mesh.material.color, {
        r:newColor.r,
        g:newColor.g,
        b:newColor.b
    })
   }
})