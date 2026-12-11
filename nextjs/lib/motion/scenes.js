// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:opening
  motionKit.scene('opening', () => {
    const section = document.getElementById('opening');
    const backdrop = section.querySelector('.op__backdrop');
    const disc = section.querySelector('.op__disc');
    motionKit.measure(() => {
      const box = motionKit.box(backdrop), d = motionKit.box(disc);
      const cx = d.x + d.w / 2 - box.x, cy = d.y + d.h / 2 - box.y;
      const far = Math.hypot(Math.max(cx, box.w - cx), Math.max(cy, box.h - cy));
      motionKit.set(section, { '--opening-cover': ((far + 8) / (d.w / 2)).toFixed(4) });
    });
  });

  // scene-script:wave
  motionKit.scene('wave', () => {
    const track = document.querySelector('#overheard .oh__track');
    track.append(...[...track.children].map(item => {
      const clone = item.cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      clone.inert = true;
      return clone;
    }));
  });

  // scene-script:deal
  motionKit.scene('deal', () => {
    const rows = [...document.querySelectorAll('#events .ev__list > li')];
    motionKit.measure(() => {
      const top = motionKit.box(rows[0]).y;
      rows.forEach((row, i) => motionKit.set(row, { '--events-y': `${top - motionKit.box(row).y + i * 7}px` }));
    });
  });
}
