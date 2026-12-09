// Build a timeline from the surviving ink, never from time spent drawing or erasing.
const canvasFactory = (width, height) => {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
};

export const paintStroke = (ctx, stroke, width, height, offsetX = 0, offsetY = 0) => {
  if (!stroke.points?.length) return;
  ctx.lineWidth = stroke.size || 6;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = ctx.fillStyle = stroke.color || '#111111';
  const [first, ...rest] = stroke.points;
  ctx.beginPath();
  ctx.moveTo(first.x * width - offsetX, first.y * height - offsetY);
  for (const point of rest) ctx.lineTo(point.x * width - offsetX, point.y * height - offsetY);
  ctx.stroke();
  if (!rest.length) {
    ctx.beginPath();
    ctx.arc(first.x * width - offsetX, first.y * height - offsetY, ctx.lineWidth / 2, 0, Math.PI * 2);
    ctx.fill();
  }
};

const boundsOf = (stroke, width, height) => {
  const radius = (stroke.size || 6) / 2 + 2;
  let left = width, top = height, right = 0, bottom = 0;
  for (const point of stroke.points) {
    left = Math.min(left, point.x * width - radius);
    top = Math.min(top, point.y * height - radius);
    right = Math.max(right, point.x * width + radius);
    bottom = Math.max(bottom, point.y * height + radius);
  }
  const x = Math.max(0, Math.floor(left));
  const y = Math.max(0, Math.floor(top));
  return { x, y, width: Math.max(1, Math.ceil(Math.min(width, right)) - x), height: Math.max(1, Math.ceil(Math.min(height, bottom)) - y) };
};

const overlaps = (a, b) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;

// A summed alpha map makes checking surviving ink near each path sample constant-time.
const alphaMap = (canvas) => {
  const { width, height } = canvas;
  const data = canvas.getContext('2d').getImageData(0, 0, width, height).data;
  const stride = width + 1;
  const sums = new Float64Array(stride * (height + 1));
  for (let y = 0; y < height; y++) {
    let row = 0;
    for (let x = 0; x < width; x++) {
      row += data[(y * width + x) * 4 + 3];
      sums[(y + 1) * stride + x + 1] = sums[y * stride + x + 1] + row;
    }
  }
  return (x, y, radius) => {
    const left = Math.max(0, Math.min(width, Math.floor(x - radius)));
    const right = Math.max(0, Math.min(width, Math.ceil(x + radius)));
    const top = Math.max(0, Math.min(height, Math.floor(y - radius)));
    const bottom = Math.max(0, Math.min(height, Math.ceil(y + radius)));
    return sums[bottom * stride + right] - sums[top * stride + right]
      - sums[bottom * stride + left] + sums[top * stride + left] > 0;
  };
};

export const buildReplay = (strokes, width, height, createCanvas = canvasFactory) => {
  const valid = strokes.filter((stroke) => stroke.points?.length);
  const erasers = valid.filter((stroke) => stroke.mode === 'erase')
    .map((stroke) => ({ stroke, index: valid.indexOf(stroke), bounds: boundsOf(stroke, width, height) }));
  const layers = [];
  let duration = 0;
  valid.forEach((stroke, index) => {
    if (stroke.mode === 'erase') return;
    const bounds = boundsOf(stroke, width, height);
    const image = createCanvas(bounds.width, bounds.height);
    const ctx = image.getContext('2d');
    paintStroke(ctx, stroke, width, height, bounds.x, bounds.y);
    ctx.globalCompositeOperation = 'destination-out';
    for (const eraser of erasers) {
      if (eraser.index > index && overlaps(bounds, eraser.bounds)) {
        paintStroke(ctx, eraser.stroke, width, height, bounds.x, bounds.y);
      }
    }
    ctx.globalCompositeOperation = 'source-over';
    const hasInk = alphaMap(image);
    if (!hasInk(bounds.width / 2, bounds.height / 2, Math.max(bounds.width, bounds.height))) return;
    const steps = [];
    const radius = (stroke.size || 6) / 2 + 1;
    let length = 0;
    const add = (from, to) => {
      const x = ((from.x + to.x) / 2) * width - bounds.x;
      const y = ((from.y + to.y) / 2) * height - bounds.y;
      if (!hasInk(x, y, radius)) return;
      const weight = Math.max(1, Math.hypot((to.x - from.x) * width, (to.y - from.y) * height));
      steps.push({ from, to, start: length, end: length + weight });
      length += weight;
    };
    const points = stroke.points;
    if (points.length === 1) add(points[0], points[0]);
    for (let i = 1; i < points.length; i++) {
      const from = points[i - 1], to = points[i];
      const count = Math.max(1, Math.ceil(Math.hypot((to.x - from.x) * width, (to.y - from.y) * height) / 3));
      for (let j = 0; j < count; j++) {
        const at = (fraction) => ({ x: from.x + (to.x - from.x) * fraction, y: from.y + (to.y - from.y) * fraction });
        add(at(j / count), at((j + 1) / count));
      }
    }
    if (!steps.length) return;
    // Give dots a short visible beat, but do not add pauses between players.
    const weight = Math.max(24, length);
    layers.push({ stroke, bounds, image, steps, length, start: duration, end: duration + weight });
    duration += weight;
  });
  return { layers, duration, width, height, strokes: valid };
};

export const renderReplay = (ctx, replay, progress, createCanvas = canvasFactory) => {
  const time = Math.max(0, Math.min(1, progress)) * replay.duration;
  ctx.clearRect(0, 0, replay.width, replay.height);
  if (progress >= 1) {
    // Preserve the exact final compositing, including antialiasing at overlapping edges.
    for (const stroke of replay.strokes) {
      ctx.globalCompositeOperation = stroke.mode === 'erase' ? 'destination-out' : 'source-over';
      paintStroke(ctx, stroke, replay.width, replay.height);
    }
    ctx.globalCompositeOperation = 'source-over';
    return replay.layers.at(-1)?.stroke.owner ?? null;
  }
  let owner = null;
  for (const layer of replay.layers) {
    if (time <= layer.start) break;
    owner = layer.stroke.owner;
    const { bounds } = layer;
    if (time >= layer.end) {
      ctx.drawImage(layer.image, bounds.x, bounds.y);
      continue;
    }
    const canvas = createCanvas(bounds.width, bounds.height);
    const partial = canvas.getContext('2d');
    const distance = ((time - layer.start) / (layer.end - layer.start)) * layer.length;
    for (const step of layer.steps) {
      if (distance <= step.start) break;
      const fraction = Math.min(1, (distance - step.start) / (step.end - step.start));
      const to = { x: step.from.x + (step.to.x - step.from.x) * fraction, y: step.from.y + (step.to.y - step.from.y) * fraction };
      paintStroke(partial, { ...layer.stroke, points: [step.from, to] }, replay.width, replay.height, bounds.x, bounds.y);
      // Zero-length paths must also reproduce taps (dots).
      if (step.from.x === to.x && step.from.y === to.y) {
        paintStroke(partial, { ...layer.stroke, points: [to] }, replay.width, replay.height, bounds.x, bounds.y);
      }
    }
    // This mask removes every later erasure before the ink ever reaches the screen.
    partial.globalCompositeOperation = 'destination-in';
    partial.drawImage(layer.image, 0, 0);
    ctx.drawImage(canvas, bounds.x, bounds.y);
    break;
  }
  return owner;
};
