const canvas = document.getElementById('bgCanvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);

// Shape container come nel reel
const shapeContainer = new THREE.Group();
const geometry = new THREE.IcosahedronGeometry(1, 1);
for(let i = 0; i < 20; i++) {
    const material = new THREE.MeshBasicMaterial({ color: 0x00ff88, wireframe: true });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(Math.random()*10-5, Math.random()*10-5, Math.random()*10-5);
    shapeContainer.add(mesh);
} 
<h1>Hi, I am Frank</h1>
scene.add(shapeContainer);
camera.position.z = 5;

const clock = new THREE.Clock();
const FLOATSPEED = 0.01, floatAmp = 0.5;
let scrollProgress = 0; // 0-1 basato su scroll

// Parallax scroll listener
window.addEventListener('scroll', () => {
    scrollProgress = window.scrollY / (document.body.scrollHeight - window.innerHeight);
    document.documentElement.style.setProperty('--scroll', scrollProgress);
    canvas.style.setProperty('--hue', (120 + scrollProgress * 60) + 'deg'); // Cambia colore con scroll
});

function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    const tt = t * FLOATSPEED;
    // Varia con scroll: più basso = più amp + rotazione
    const ampMod = floatAmp * (1 + scrollProgress * 2); // Intensità x3 max
    shapeContainer.position.y = Math.sin(tt) * 2 * ampMod;
    shapeContainer.rotation.x = Math.sin(tt) * 0.5 * ampMod;
    shapeContainer.rotation.z = Math.sin(tt * 0.8) * ampMod;
    shapeContainer.rotation.y += 0.005 + scrollProgress * 0.01; // Velocità extra
    renderer.render(scene, camera);
}
animate();

// Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
