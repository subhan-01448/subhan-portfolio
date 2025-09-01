// Utility
function el(tag, className) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  return e;
}

document.getElementById('year').textContent = new Date().getFullYear();

async function main() {
  try {
    console.log("📡 Fetching data.json...");
    const res = await fetch('data.json', { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status} - ${res.statusText}`);

    const items = await res.json();
    console.log(`✅ Loaded ${items.length} items from data.json:`, items);

    const grid = document.getElementById('grid');
    grid.innerHTML = '';

    if (!items.length) {
      grid.innerHTML = '<p style="color:#b9b2ad">⚠ data.json is empty.</p>';
      return;
    }

    items.forEach(item => {
      const imgPath = `images/${item.file}`;
      console.log(`🖼 Checking image: ${imgPath}`);

      // Test image load
      const testImg = new Image();
      testImg.onload = () => console.log(`✅ Found: ${imgPath}`);
      testImg.onerror = () => console.error(`❌ Missing: ${imgPath}`);

      testImg.src = imgPath;

      // Build card
      const card = el('article', 'card');
      const wrap = el('div', 'thumb-wrap');
      const img = el('img', 'thumb');
      img.src = imgPath;
      img.alt = item.title || 'Portfolio item';
      wrap.appendChild(img);

      const content = el('div', 'content');
      const h3 = el('h3', 'title'); h3.textContent = item.title || 'Untitled';
      const p = el('p', 'desc'); p.textContent = item.description || '';
      content.appendChild(h3);
      content.appendChild(p);

      card.appendChild(wrap);
      card.appendChild(content);
      grid.appendChild(card);
    });

  } catch (err) {
    console.error("❌ Error loading portfolio:", err);
    document.getElementById('grid').innerHTML =
      `<p style="color:red">Error: ${err.message}</p>`;
  }
}

main();

document.addEventListener('mousemove', e => {
  const stars = document.querySelectorAll('.star');
  stars.forEach((star, i) => {
    const offset = (i + 1) * 0.5;
    const x = (e.clientX - window.innerWidth / 2) * offset * 0.01;
    const y = (e.clientY - window.innerHeight / 2) * offset * 0.01;
    star.style.transform = `translate(${x}px, ${y}px)`;
  });
});