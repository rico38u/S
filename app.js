/* =========================================================
   NOVA HUB — App logic
   Handles navigation, rendering demo data, and small
   interactive behaviors (cart, player, toasts).
========================================================= */
(function(){

  function toast(msg){
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('is-shown');
    clearTimeout(t.__timer);
    t.__timer = setTimeout(() => t.classList.remove('is-shown'), 2200);
  }

  /* ---------------- Navigation ---------------- */
  function initNav(){
    const items = document.querySelectorAll('.nav-item');
    items.forEach(btn => {
      btn.addEventListener('click', () => {
        items.forEach(b => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        document.querySelectorAll('.view').forEach(v => v.classList.remove('is-active'));
        document.getElementById('view-' + btn.dataset.section).classList.add('is-active');
        document.getElementById('sidebar').classList.remove('is-open');
      });
    });

    document.getElementById('menuToggle').addEventListener('click', () => {
      document.getElementById('sidebar').classList.toggle('is-open');
    });
  }

  function initTopControls(){
    const muteBtn = document.getElementById('muteToggle');
    muteBtn.addEventListener('click', () => {
      const next = !NovaSound.isEnabled();
      NovaSound.setEnabled(next);
      muteBtn.innerHTML = next ? '<i data-lucide="volume-2"></i>' : '<i data-lucide="volume-x"></i>';
      lucide.createIcons();
      toast(next ? 'صوت الأزرار مفعّل' : 'تم كتم صوت الأزرار');
    });

    const themeBtn = document.getElementById('themeToggle');
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('is-light');
      toast('تم تبديل السطوع');
    });
  }

  /* ---------------- Pulse (Feed) ---------------- */
  function renderPulse(){
    const rail = document.getElementById('storiesRail');
    rail.innerHTML = NovaData.stories.map(s => `
      <div class="story" data-sound="tick">
        <div class="story-inner" style="background-image:url('${s.img}')">
          <span>${s.name}</span>
        </div>
        <div class="story-avatar"></div>
      </div>
    `).join('');

    const feed = document.getElementById('feedList');
    feed.innerHTML = NovaData.posts.map((p, i) => `
      <article class="post glass">
        <div class="post-head">
          <span class="avatar-ring sm"><i data-lucide="user-round"></i></span>
          <div><strong>${p.name}</strong><small>${p.time}</small></div>
        </div>
        <p class="post-text">${p.text}</p>
        ${p.img ? `<div class="post-media" style="background-image:url('${p.img}')"></div>` : ''}
        <div class="post-actions">
          <button class="like-btn ${p.liked ? 'liked' : ''}" data-index="${i}" data-sound="tick">
            <i data-lucide="heart"></i> <span class="like-count">${p.likes}</span>
          </button>
          <button data-sound="tick"><i data-lucide="message-circle"></i> ${p.comments}</button>
          <button data-sound="tick"><i data-lucide="share-2"></i> مشاركة</button>
        </div>
      </article>
    `).join('');

    feed.querySelectorAll('.like-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = +btn.dataset.index;
        const post = NovaData.posts[idx];
        post.liked = !post.liked;
        post.likes += post.liked ? 1 : -1;
        btn.classList.toggle('liked', post.liked);
        btn.querySelector('.like-count').textContent = post.likes;
      });
    });

    document.getElementById('trendList').innerHTML = NovaData.trends.map(t => `
      <li><span class="tag">${t.tag}</span><span class="count">${t.count}</span></li>
    `).join('');

    document.getElementById('suggestList').innerHTML = NovaData.suggestions.map(s => `
      <li>
        <span class="who"><span class="avatar-ring sm"><i data-lucide="user-round"></i></span> ${s.name}</span>
        <button data-sound="tick">متابعة</button>
      </li>
    `).join('');
  }

  /* ---------------- Stream (Video) ---------------- */
  function renderStream(){
    const chipsWrap = document.getElementById('streamChips');
    const chips = ['الكل','تقنية','طبخ','سفر','رياضة','تصميم'];
    chipsWrap.innerHTML = chips.map((c,i) => `<button class="chip ${i===0?'is-active':''}" data-sound="tick">${c}</button>`).join('');
    chipsWrap.querySelectorAll('.chip').forEach(ch => ch.addEventListener('click', () => {
      chipsWrap.querySelectorAll('.chip').forEach(c => c.classList.remove('is-active'));
      ch.classList.add('is-active');
    }));

    document.getElementById('videoGrid').innerHTML = NovaData.videos.map(v => `
      <div class="video-card glass" data-sound="tick">
        <div class="video-thumb" style="background-image:url('${v.img}')">
          <span class="dur">${v.dur}</span>
        </div>
        <div class="video-info">
          <div>
            <strong>${v.title}</strong>
            <small>${v.channel}</small>
          </div>
        </div>
      </div>
    `).join('');

    document.getElementById('shortsList').innerHTML = NovaData.shorts.map(s => `
      <div class="short-card" data-sound="tick" style="background-image:url('${s.img}')">
        <span>${s.label}</span>
      </div>
    `).join('');
  }

  /* ---------------- Sound (Music) ---------------- */
  let currentTrack = 0;
  let isPlaying = false;

  function renderSound(){
    document.getElementById('playlistList').innerHTML = NovaData.playlists.map((p,i) => `
      <li class="${i===0?'is-active':''}" data-sound="tick">
        <span class="pl-swatch" style="background-image:url('${p.img}')"></span> ${p.name}
      </li>
    `).join('');

    const hero = NovaData.heroPlaylist;
    document.getElementById('heroPlaylist').style.backgroundImage = `url('${hero.img}')`;
    document.getElementById('heroPlaylist').innerHTML = `
      <div class="hero-art" style="background-image:url('${hero.art}')"></div>
      <div class="hero-meta">
        <small>قائمة تشغيل</small>
        <h2>${hero.title}</h2>
        <small>${hero.subtitle}</small>
      </div>
    `;

    renderTrackTable();
  }

  function renderTrackTable(){
    document.getElementById('trackTableBody').innerHTML = NovaData.tracks.map((t,i) => `
      <div class="track-row ${i===currentTrack ? 'is-playing':''}" data-index="${i}" data-sound="tick">
        <span>${i+1}</span>
        <div class="track-title"><strong>${t.title}</strong><small>${t.artist}</small></div>
        <span class="col-album">${t.album}</span>
        <span>${t.dur}</span>
      </div>
    `).join('');

    document.querySelectorAll('.track-row[data-index]').forEach(row => {
      row.addEventListener('click', () => {
        currentTrack = +row.dataset.index;
        isPlaying = true;
        updatePlayer();
        renderTrackTable();
      });
    });
  }

  function updatePlayer(){
    const t = NovaData.tracks[currentTrack];
    document.getElementById('npTitle').textContent = t.title;
    document.getElementById('npArtist').textContent = t.artist;
    const btn = document.getElementById('playBtn');
    btn.innerHTML = isPlaying ? '<i data-lucide="pause"></i>' : '<i data-lucide="play"></i>';
    lucide.createIcons();
    document.querySelector('.spin-slow')?.style.setProperty('animation-play-state', isPlaying ? 'running' : 'paused');
  }

  function initPlayer(){
    document.getElementById('playBtn').addEventListener('click', () => {
      isPlaying = !isPlaying;
      updatePlayer();
    });
  }

  /* ---------------- Market (Shopping) ---------------- */
  let cart = [];

  function renderMarket(){
    const chipsWrap = document.getElementById('marketChips');
    chipsWrap.innerHTML = NovaData.productChips.map((c,i) => `<button class="chip ${i===0?'is-active':''}" data-sound="tick">${c}</button>`).join('');
    chipsWrap.querySelectorAll('.chip').forEach(ch => ch.addEventListener('click', () => {
      chipsWrap.querySelectorAll('.chip').forEach(c => c.classList.remove('is-active'));
      ch.classList.add('is-active');
    }));

    document.getElementById('productGrid').innerHTML = NovaData.products.map((p,i) => `
      <div class="product-card glass">
        <div class="product-img" style="background-image:url('${p.img}')"></div>
        <h4>${p.name}</h4>
        <span class="stars">${p.rating}</span>
        <div class="price-row">
          <span>
            <span class="price">${p.price} ر.س</span>
            ${p.old ? `<span class="old-price">${p.old} ر.س</span>` : ''}
          </span>
          <button class="add-btn" data-index="${i}" data-sound="pop">أضف</button>
        </div>
      </div>
    `).join('');

    document.querySelectorAll('.add-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = NovaData.products[+btn.dataset.index];
        cart.push(p);
        renderCart();
        toast(`تمت إضافة "${p.name}" إلى السلة`);
      });
    });

    document.querySelector('.checkout-btn').addEventListener('click', () => {
      if (!cart.length){ toast('سلتك فاضية حالياً'); return; }
      toast('تم إرسال طلبك بنجاح 🎉');
      cart = [];
      renderCart();
    });

    renderCart();
  }

  function renderCart(){
    const wrap = document.getElementById('cartItems');
    if (!cart.length){
      wrap.innerHTML = '<p class="empty-hint">سلتك فاضية، ضيف منتج من القائمة</p>';
    } else {
      wrap.innerHTML = cart.map(p => `
        <div class="cart-item"><span>${p.name}</span><strong>${p.price} ر.س</strong></div>
      `).join('');
    }
    const total = cart.reduce((s,p) => s + p.price, 0);
    document.getElementById('cartTotal').textContent = total + ' ر.س';
  }

  /* ---------------- Arcade (Games) ---------------- */
  function renderArcade(){
    document.getElementById('arcadeHero').style.backgroundImage = `url('https://picsum.photos/seed/nova-arcade-hero/1200/400')`;
    document.getElementById('arcadeHero').innerHTML = `
      <small>إصدار جديد</small>
      <h2>رحلة الفضاء: الفصل الثاني</h2>
      <button data-sound="pop">العب الآن</button>
    `;

    document.getElementById('libraryGrid').innerHTML = NovaData.games.map(g => `
      <div class="game-tile" data-sound="tick" style="background-image:url('${g.img}')">
        ${g.playing ? '<span class="playing-badge">قيد التشغيل</span>' : ''}
        <span>${g.name}</span>
      </div>
    `).join('');

    document.getElementById('dealsRow').innerHTML = NovaData.deals.map(d => `
      <div class="deal-card glass">
        <div class="deal-img" style="background-image:url('${d.img}')"></div>
        <h4>${d.name}</h4>
        <div class="deal-price">
          <span class="discount">${d.discount}</span>
          <strong>${d.price} ر.س</strong>
        </div>
      </div>
    `).join('');
  }

  /* ---------------- Boot ---------------- */
  document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initTopControls();
    renderPulse();
    renderStream();
    renderSound();
    initPlayer();
    renderMarket();
    renderArcade();

    if (window.lucide) lucide.createIcons();
    NovaSound.bindAll(document);

    // Re-bind sound + icons for any dynamically added buttons on first interaction
    const observer = new MutationObserver(() => {
      NovaSound.bindAll(document);
    });
    observer.observe(document.body, { childList:true, subtree:true });
  });

})();
