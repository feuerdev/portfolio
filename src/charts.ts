export {};

const REACH = 30;

const tip = document.createElement('div');
tip.className = 'chart-tip';
tip.setAttribute('role', 'status');
tip.hidden = true;

let active: SVGGraphicsElement | undefined;

function hide(): void {
  active?.ownerSVGElement?.querySelectorAll('.active, .faded').forEach(mark => mark.classList.remove('active', 'faded'));
  active = undefined;
  tip.hidden = true;
}

function place(): void {
  if (!active) return;
  const box = active.getBoundingClientRect();
  const centred = box.left + box.width / 2 - tip.offsetWidth / 2;
  const left = Math.max(8, Math.min(centred, document.documentElement.clientWidth - tip.offsetWidth - 8));
  const above = box.top - tip.offsetHeight - 8;
  tip.style.left = `${left + scrollX}px`;
  tip.style.top = `${(above < 8 ? box.bottom + 8 : above) + scrollY}px`;
}

function show(mark: SVGGraphicsElement, marks: SVGGraphicsElement[]): void {
  if (mark === active) return;
  hide();
  active = mark;
  mark.classList.add('active');
  const { group, tip: details = '' } = mark.dataset;
  if (group) marks.filter(other => other.dataset.group !== group).forEach(other => other.classList.add('faded'));

  const [heading, facts] = details.split('|');
  const name = document.createElement('strong');
  name.textContent = heading;
  tip.replaceChildren(name, document.createElement('br'), facts);
  tip.hidden = false;
  place();
}

function nearest(marks: SVGGraphicsElement[], event: PointerEvent): SVGGraphicsElement | undefined {
  let best: SVGGraphicsElement | undefined;
  let distance = REACH;
  for (const mark of marks) {
    const box = mark.getBoundingClientRect();
    const away = Math.hypot(box.left + box.width / 2 - event.clientX, box.top + box.height / 2 - event.clientY);
    if (away < distance) [best, distance] = [mark, away];
  }
  return best;
}

function stepFor(key: string): number {
  if (key === 'ArrowRight') return 1;
  return key === 'ArrowLeft' ? -1 : 0;
}

async function makeInteractive(image: HTMLImageElement): Promise<void> {
  const response = await fetch(image.src);
  if (!response.ok) return;
  const source = new DOMParser().parseFromString(await response.text(), 'image/svg+xml').documentElement;
  const chart = document.importNode(source, true) as Element;
  if (!(chart instanceof SVGSVGElement)) return;

  const marks = [...chart.querySelectorAll<SVGGraphicsElement>('[data-tip]')];
  const point = (event: PointerEvent): void => {
    const mark = nearest(marks, event);
    if (mark) show(mark, marks);
    else hide();
  };
  chart.setAttribute('aria-label', image.alt);
  chart.setAttribute('tabindex', '0');
  chart.addEventListener('pointermove', point);
  chart.addEventListener('pointerdown', point);
  chart.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse') hide(); });
  chart.addEventListener('blur', hide);
  chart.addEventListener('keydown', event => {
    if (event.key === 'Escape') hide();
    const step = stepFor(event.key);
    if (!step) return;
    event.preventDefault();
    const from = active ? marks.indexOf(active) : Math.min(-step, 0);
    const mark = marks[(from + step + marks.length) % marks.length];
    mark.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    show(mark, marks);
  });
  image.parentElement?.addEventListener('scroll', place);
  image.replaceWith(chart);
}

document.body.append(tip);
document.querySelectorAll<HTMLImageElement>('.wide img').forEach(image => { makeInteractive(image).catch(() => {}); });
