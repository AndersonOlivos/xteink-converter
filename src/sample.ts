// Original landscape, generated once locally.
export function landscape() {
  let c = document.createElement("canvas");
  c.width = 960;
  c.height = 1600;
  let a = c.getContext("2d")!,
    seed = 173;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let sky = a.createLinearGradient(0, 0, 0, 900);
  sky.addColorStop(0, "#83a2b3");
  sky.addColorStop(0.83, "#ffdeae");
  a.fillStyle = sky;
  a.fillRect(0, 0, 960, 1600);
  a.fillStyle = "#fffcde";
  a.beginPath();
  a.arc(660, 404, 138, 0, 7);
  a.fill();
  for (let i = 0; i < 8; i++) {
    let x = 160 + r() * 320,
      y = 300 + r() * 230,
      s = 8 + r() * 18;
    a.beginPath();
    a.moveTo(x - s, y - 6);
    a.quadraticCurveTo(x, y - 3, x, y + 5);
    a.quadraticCurveTo(x + 5, y - 7, x + s, y - 8);
    a.lineWidth = 4;
    a.stroke();
  }
  for (let k = 0; k < 6; k++) {
    let g = a.createLinearGradient(0, 510 + k * 160, 0, 1120 + k * 138);
    g.addColorStop(
      0,
      ["#928f89", "#667682", "#495762", "#34444e", "#1c2a35", "#070f15"][k],
    );
    g.addColorStop(1, k < 5 ? "#ffe9cb" : "#09141a");
    a.fillStyle = g;
    let jitter = 0;
    for (let x = 0; x < 960; x++) {
      jitter = jitter * 0.977 + r() * 9 - 4.5;
      let y =
        645 +
        151 * k +
        123 * Math.sin(x * 0.0048 + k * 3) +
        36 * Math.cos(x * 0.014 + k) +
        10 * Math.sin(x * 0.045) +
        jitter;
      a.fillRect(x, y, 1, 1600);
      if (k > 1 && r() < 0.12) {
        let h = (0.13 + r() ** 3) * [0, 0, 25, 70, 160, 390][k];
        a.fillRect(x, y - h, h * 0.012, h + 10);
        for (let j = 0; j < h; j += 2) {
          let l = (0.02 + j * 0.14) * r();
          a.beginPath();
          a.moveTo(x, y - h + j - 5);
          a.lineTo(x - l, y - h + j + l * 0.65);
          a.lineTo(x + l, y - h + j + l * 0.6);
          a.fill();
        }
      }
    }
  }
  return c;
}
