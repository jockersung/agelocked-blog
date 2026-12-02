import { ROUTES } from '../data/island-routes';
import { STATIONS } from '../utils/categories';
import { createGuideAudio } from './island-guide-audio.js';

// Foot positions on the sidewalks in the original 1672 × 941 illustration.
// Retrace the same streets on the return trip so Jason never cuts across a building.
const route = [
  { x:610, y:391, stop:'body' }, { x:514, y:432 }, { x:370, y:482 },
  { x:223, y:537 }, { x:133, y:570 }, { x:171, y:604 }, { x:261, y:644 },
  { x:338, y:668 }, { x:465, y:685, stop:'hair' }, { x:500, y:695 },
  { x:435, y:747 }, { x:526, y:788 }, { x:627, y:819 },
  { x:785, y:847, stop:'checkup' }, { x:845, y:858 }, { x:997, y:796 },
  { x:1128, y:714 }, { x:1228, y:661, stop:'heart' }, { x:1397, y:588 },
  { x:1530, y:550 }, { x:1633, y:512 }, { x:1646, y:477 },
  { x:1522, y:459, stop:'sexual-health' }, { x:1363, y:440 },
  { x:1272, y:428 }, { x:1204, y:421 }, { x:1093, y:411, stop:'face' },
];
const distances = [0];
for (let i = 1; i < route.length; i++) {
  distances.push(distances[i - 1] + Math.hypot(route[i].x - route[i - 1].x, route[i].y - route[i - 1].y));
}
const end = distances[distances.length - 1];
const speed = 85; // source-image pixels per second
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const stage = document.querySelector<HTMLElement>('.map-area')!;
const guide = stage.querySelector<HTMLElement>('.guide')!;
const control = document.querySelector<HTMLButtonElement>('.tour-toggle')!;
let position = 0, direction = 1, dwell = .9;
let target: number | null = null;
let running = !reduced.matches, onScreen = false, frame = 0, previous = 0;
const voice = document.querySelector<HTMLButtonElement>('.voice-toggle')!;
const retry = document.querySelector<HTMLButtonElement>('.voice-retry')!;
const status = document.querySelector<HTMLElement>('.tour-status')!;
const audio = document.querySelector<HTMLAudioElement>('#jasonGuideAudio')!;
const recordings = ROUTES.find(route => route.id === 'men')!.stations;
let voiceEnabled = false, stationName = '';
const player = createGuideAudio(audio, {
  onState(state: string) {
    status.textContent = state === 'playing' ? '正在導覽・' + stationName
      : state === 'loading' ? '載入語音・' + stationName : '';
    schedule();
  },
  onError(error: { name?: string } | null) {
    if (error?.name === 'NotAllowedError') {
      retry.hidden = false;
      status.textContent = stationName + '已到站';
    } else {
      status.textContent = stationName + '語音暫時無法播放';
    }
    schedule();
  },
});

function narrateHere() {
  const i = distances.findIndex(d => Math.abs(d - position) < .001);
  const id = route[i]?.stop;
  const recording = recordings.find(station => station.island === id);
  if (!voiceEnabled || !recording) return;
  stationName = STATIONS.find(station => station.slug === id)!.label;
  retry.hidden = true;
  void player.play(recording.audio);
}

function stopVoice() {
  retry.hidden = true;
  player.stop();
}

voice.hidden = false;
voice.addEventListener('click', () => {
  voiceEnabled = !voiceEnabled;
  voice.setAttribute('aria-pressed', String(voiceEnabled));
  voice.textContent = voiceEnabled ? '到站語音：開' : '到站語音：關';
  if (voiceEnabled) {
    status.textContent = '到站時播放';
    narrateHere();
  } else stopVoice();
});
retry.addEventListener('click', narrateHere);

function render(moving: boolean) {
  let right = distances.findIndex(distance => distance > position);
  if (right === -1) right = route.length - 1;
  const a = route[right - 1], b = route[right];
  const t = (position - distances[right - 1]) / (distances[right] - distances[right - 1]);
  guide.style.left = ((a.x + (b.x - a.x) * t) / 1672 * 100) + '%';
  guide.style.top = ((a.y + (b.y - a.y) * t - 72) / 869 * 100) + '%';
  guide.style.setProperty('--facing', String(Math.sign(b.x - a.x) * direction));
  guide.classList.toggle('walking', moving);
}

function schedule() {
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
  previous = 0;
  control.textContent = running ? '暫停散步' : '繼續散步';
  render(false);
  if (running && onScreen && !document.hidden && !player.isActive() && retry.hidden) frame = requestAnimationFrame(tick);
}

function tick(now: number) {
  const dt = previous ? Math.min((now - previous) / 1000, .1) : 0;
  previous = now;
  if (dwell > 0) {
    dwell -= dt;
    render(false);
  } else {
    const limit = target ?? (direction > 0 ? end : 0);
    const next = position + direction * Math.min(speed * dt, Math.abs(limit - position));
    const crossedStop = (target === null || voiceEnabled) ? distances.findIndex((distance, i) =>
      route[i].stop && (distance - position) * direction > 0 && (next - distance) * direction >= 0) : -1;
    position = crossedStop < 0 ? next : distances[crossedStop];
    if (Math.abs(position - limit) < .001) {
      if (target !== null) {
        target = null;
        running = false;
        schedule();
        narrateHere();
        return;
      }
      direction *= -1;
      dwell = 1.1;
    } else if (crossedStop >= 0) dwell = 1.1;
    render(dwell <= 0);
    if (crossedStop >= 0 && voiceEnabled) {
      narrateHere();
      return;
    }
  }
  frame = requestAnimationFrame(tick);
}

function walkTo(destination: number) {
  stopVoice();
  direction = destination < position ? -1 : 1;
  target = destination;
  dwell = 0;
  running = true;
  schedule();
}

stage.addEventListener('keydown', event => {
  if (event.target !== stage || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  const stops = distances.filter((_, i) => route[i].stop);
  const destination = event.key === 'ArrowRight'
    ? stops.find(stop => stop > position + 1)
    : stops.reverse().find(stop => stop < position - 1);
  if (destination !== undefined) walkTo(destination);
});

// Project a road tap onto the nearest sidewalk segment. Buildings remain ordinary article links.
stage.addEventListener('click', event => {
  if (!(event.target instanceof Element) || event.target.closest('a')) return;
  const rect = stage.getBoundingClientRect();
  const x = (event.clientX - rect.left) * 1672 / rect.width;
  const y = (event.clientY - rect.top) * 869 / rect.height + 72;
  let nearest = Infinity, destination = position;
  for (let i = 1; i < route.length; i++) {
    const a = route[i - 1], b = route[i], dx = b.x - a.x, dy = b.y - a.y;
    const t = Math.max(0, Math.min(1, ((x - a.x) * dx + (y - a.y) * dy) / (dx * dx + dy * dy)));
    const gap = Math.hypot(x - a.x - t * dx, y - a.y - t * dy);
    if (gap < nearest) {
      nearest = gap;
      destination = distances[i - 1] + t * (distances[i] - distances[i - 1]);
    }
  }
  if (nearest > 105) return;
  walkTo(destination);
});
control.hidden = false;
control.addEventListener('click', () => {
  running = !running;
  target = null;
  stopVoice();
  schedule();
});
new IntersectionObserver(([entry]) => {
  onScreen = entry.isIntersecting;
  if (!onScreen) stopVoice();
  schedule();
}).observe(stage);
document.addEventListener('visibilitychange', () => { if (document.hidden) stopVoice(); schedule(); });
window.addEventListener('pagehide', stopVoice);
reduced.addEventListener('change', () => { running = !reduced.matches; target = null; schedule(); });
schedule();
