/* The content is pre-rendered; opening index.html directly works offline. */
const devices = [...document.querySelectorAll('.entry')];
document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    let count = 0;
    devices.forEach(entry => { entry.hidden = filter !== 'all' && entry.dataset.kind !== filter; if (!entry.hidden) count++; });
    document.getElementById('count').textContent = `Showing ${filter === 'all' ? 'all ' : ''}${count} ${filter === 'all' ? 'devices' : filter === 'laptop' ? 'notebooks' : filter === 'desktop' ? 'desktops' : 'display'}`;
  });
});
const spans = [[2006,2008],[2008,2010],[2010,2012],[2012,2014],[2014,2017],[2016,2018],[2017,2021],[2018,2020],[2020,2022],[2021,2022],[2022,null],[2022,2024],[2024,2024],[2024,2026],[2026,null]];
const chart = document.getElementById('chart');
chart.innerHTML = '<div class="axis"><span>OWNERSHIP</span><div class="ticks"><span style="left:0">2006</span><span style="left:23.81%">2011</span><span style="left:47.62%">2016</span><span style="left:71.43%">2021</span><span style="left:95.24%">2026 →</span></div></div>';
devices.forEach((entry, i) => {
  const [start,end] = spans[i];
  const row = document.createElement('div'); row.className = 'chart-row';
  const link = document.createElement('a'); link.href = '#'+entry.id;
  link.textContent = entry.querySelector('h3').textContent.replace(' with Retina display',' Retina').replace(' with PROLED XDR Display',' PROLED').replace(' with ',' ');
  link.title = `${entry.querySelector('h3').textContent}, ${start}–${end ?? 'present'}`;
  link.addEventListener('click', () => { if(entry.hidden) document.querySelector('[data-filter="all"]').click(); });
  const track = document.createElement('div'); track.className = 'track';
  const bar = document.createElement('a'); bar.href = '#'+entry.id; bar.className = `bar ${entry.dataset.kind} ${end === null ? 'ongoing' : end === start ? 'dot' : ''}`;
  bar.style.setProperty('--left', ((start-2006)/21*100)+'%'); bar.style.setProperty('--width', ((end === null ? 2027 : end)-start)/21*100+'%');
  bar.setAttribute('aria-label',link.title); bar.title=link.title; bar.addEventListener('click',()=>{if(entry.hidden)document.querySelector('[data-filter="all"]').click();});
  track.append(bar); row.append(link,track);chart.append(row);
});
