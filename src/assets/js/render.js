import * as THREE from "three";
import Scene from "./scene.js";
import Camera from "./camera.js";
import AxesHelper from "./axes.js";
import initAnimate from "./animate.js";


const Render = new THREE.WebGLRenderer({ antialias: true });
const dom = document.getElementById("app");



// 尺寸随容器变化
function resize() {
  const width = dom.clientWidth;
  const height = dom.clientHeight;
  Render.setSize(width, height);

  const camera = Camera.current;
  if (camera.isOrthographicCamera) {
    // 正投影：按宽高比重算左右范围，保持上下范围 s 不变
    const k = width / height;
    const s = 600;
    camera.left = -s * k;
    camera.right = s * k;
    camera.top = s;
    camera.bottom = -s;
  } else {
    // 透视：更新宽高比
    camera.aspect = width / height;
  }
  camera.updateProjectionMatrix();
}

resize();
window.addEventListener("resize", resize);



initAnimate(Render);

const refreshRender = () => {
  Render.render(Scene, Camera.current);
}

export {
  refreshRender
}

export default Render;
