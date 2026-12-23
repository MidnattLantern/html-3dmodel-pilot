import Styles from "./ModelViewer.module.scss"
import '@google/model-viewer';

function ModelViewer() {
  return (
    <div className={Styles.container}>
        <model-viewer
        className={Styles.modelViewer}
        src="models/impossible-tri-test.glb"
        alt="3D model"
        camera-controls
        auto-rotate
        ></model-viewer>
    </div>
  );
}

export default ModelViewer