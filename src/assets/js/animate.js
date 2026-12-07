import Stats from "./stats.js";
import Camera from "./camera.js";
import initControls from "./controls.js";
import Scene from "./scene.js";
const initAnimate = (Render) => {
  const controls = initControls(Camera, Render);

  let frameCount = 0;
  // 持续的渲染循环
  function animate() {
    Stats.update();
    requestAnimationFrame(animate);

    // 相机切换后，把 controls 重新绑定到新相机
    const camera = Camera.current;
    if (controls.object !== camera) {
      controls.object = camera;
      controls.update();
    }
    Render.render(Scene, camera);

    // 渲染 60 帧后（模型已加载、状态稳定）读一次统计
    if (++frameCount === 60) {
      const gl = Render.getContext();
      gl.finish(); // 等 GPU 真正画完
      console.log("calls:", Render.info.render.calls);
      console.log("triangles:", Render.info.render.triangles);
    }
  }
  animate();
};

export default initAnimate;
