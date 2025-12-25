import { useEffect, useRef, useState } from "react";
import "./App.css";



function App() {
  const [sticker, setSticker] = useState(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [filter, setFilter] = useState("none");
  const [photos, setPhotos] = useState([]);
  const [countdown, setCountdown] = useState(null);

  useEffect(() => {
    navigator.mediaDevices.getUserMedia({ video: true }).then(stream => {
      videoRef.current.srcObject = stream;
    });
  }, []);

  const captureStrip = async () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const strip = document.createElement("canvas");
    strip.width = 420;
    strip.height = 300 * 3;
    const sctx = strip.getContext("2d");

    for (let i = 0; i < 3; i++) {
      for (let c = 3; c >= 1; c--) {
        setCountdown(c);
        await new Promise(r => setTimeout(r, 500));
      }
      setCountdown(null);

      ctx.filter = filter;
      ctx.drawImage(videoRef.current, 0, 0, 420, 300);
      if (sticker) {
  ctx.font = "60px serif";
  ctx.fillText(sticker, 300, 70);
}
      sctx.drawImage(canvas, 0, i * 300);
       if (sticker) {
      sctx.font = "60px serif";
      sctx.fillText(sticker, 300, i * 300 + 70);
    }

      await new Promise(r => setTimeout(r, 400));
    }

    const data = strip.toDataURL("image/png");
    setPhotos([data, ...photos]);
  };

  const download = (img) => {
    const a = document.createElement("a");
    a.href = img;
    a.download = "photo-strip.png";
    a.click();
  };

  return (
    <div className="app">
      <div className="booth">

        <h1>Photo Booth</h1>

        <div className="camera-box">
          <div className="preview">
            {sticker && <div className="sticker">{sticker}</div>}
            <video
              ref={videoRef}
              autoPlay
              playsInline
              style={{ filter }}
            ></video>

            {countdown && <div className="countdown">{countdown}</div>}
          </div>

          <div className="controls">
            <button onClick={() => setFilter("none")}>Normal</button>
             <button onClick={() => setFilter("grayscale(1)")}>B&W</button>
            <button onClick={() => setFilter("blur(3px)")}>Blur</button>
            <button onClick={() => setFilter("sepia(1)")}>Vintage</button>

            <button onClick={() => setFilter("contrast(1.4) saturate(1.4)")}>Pop</button>
            <button onClick={() => setFilter("hue-rotate(90deg)")}>Neon</button>
            <button onClick={() => setFilter("invert(1)")}>Invert</button>
            <button onClick={() => setFilter("brightness(1.3)")}>Bright</button>
         </div>

         <div className="controls">
           <button onClick={() => setSticker("😎")}>😎</button>
           <button onClick={() => setSticker("🔥")}>🔥</button>
           <button onClick={() => setSticker("❤️")}>❤️</button>
           <button onClick={() => setSticker("⭐")}>⭐</button>
           <button onClick={() => setSticker(null)}>❌</button>
         </div>



          <button className="capture" onClick={captureStrip}>
            Take 3 Photos
          </button>

          <canvas ref={canvasRef} width="420" height="300" hidden></canvas>
        </div>

        <div className="gallery">
          {photos.map((img, i) => (
            <div key={i} className="photo">
              <img src={img} />
              <button onClick={() => download(img)}>Download</button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;
