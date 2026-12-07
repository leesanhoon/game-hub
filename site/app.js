(function () {
  var games = window.GAMES.slice();
  var grid = document.getElementById('grid');
  var chipsEl = document.getElementById('chips');
  var q = document.getElementById('q');
  var empty = document.getElementById('empty');
  var active = 'Tất cả';

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function fmtDate(d) { var p = d.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
  var newest = games.map(function (g) { return g.date; }).sort().pop();

  // thống kê
  var n3d = games.filter(function (g) { return g.view === '3D'; }).length;
  var ncam = games.filter(function (g) { return g.camera; }).length;
  document.getElementById('stats').innerHTML =
    '<div><b>' + games.length + '</b><span>game</span></div>' +
    '<div><b>' + n3d + '</b><span>game 3D</span></div>' +
    '<div><b>' + ncam + '</b><span>chơi bằng tay qua camera</span></div>';
  document.getElementById('yr').textContent = new Date().getFullYear();

  // chip thể loại (theo số game giảm dần)
  var count = {};
  games.forEach(function (g) { g.genre.forEach(function (t) { count[t] = (count[t] || 0) + 1; }); });
  // chỉ hiện thể loại có từ 2 game trở lên để thanh lọc gọn một dòng
  var tags = ['Tất cả'].concat(Object.keys(count).filter(function (t) { return count[t] >= 2; }).sort(function (a, b) { return count[b] - count[a] || a.localeCompare(b, 'vi'); }));
  chipsEl.innerHTML = tags.map(function (t) {
    return '<button class="chip" role="tab" data-t="' + esc(t) + '" aria-selected="' + (t === active) + '">' + esc(t) +
      (t === 'Tất cả' ? '' : ' <small>' + count[t] + '</small>') + '</button>';
  }).join('');
  chipsEl.addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    active = b.dataset.t;
    chipsEl.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-selected', c === b); });
    render();
  });
  q.addEventListener('input', render);

  function card(g) {
    var isNew = g.date === newest;
    return '<article class="card">' +
      '<a class="thumb" href="' + g.url + '" target="_blank" rel="noopener" aria-label="Chơi ' + esc(g.name) + '">' +
        '<img src="img/' + g.id + '.webp?v=2612072031" alt="Màn hình ' + esc(g.name) + '" loading="lazy" width="800" height="450">' +
        '<span class="play">▶ Chơi ngay</span>' +
        (isNew ? '<span class="badge new">Mới</span>' : '') +
        '<span class="badge view">' + g.view + '</span>' +
      '</a>' +
      '<div class="body">' +
        '<h2><a href="' + g.url + '" target="_blank" rel="noopener">' + esc(g.name) + '</a></h2>' +
        '<div class="tags">' + g.genre.map(function (t) { return '<span class="tag' + (t === 'Camera' ? ' cam' : '') + '">' + esc(t) + '</span>'; }).join('') + '</div>' +
        '<p class="desc">' + esc(g.desc) + '</p>' +
        '<p class="ctl"><span>Điều khiển</span>' + esc(g.controls) + '</p>' +
        '<div class="row">' +
          '<a class="btn" href="' + g.url + '" target="_blank" rel="noopener">Chơi</a>' +
          '<a class="link" href="https://github.com/leesanhoon/' + g.repo + '" target="_blank" rel="noopener">Mã nguồn</a>' +
          '<time datetime="' + g.date + '">' + fmtDate(g.date) + '</time>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); }
  function render() {
    var term = norm(q.value.trim());
    var list = games.filter(function (g) {
      if (active !== 'Tất cả' && g.genre.indexOf(active) < 0) return false;
      if (!term) return true;
      return norm(g.name + ' ' + g.desc + ' ' + g.genre.join(' ')).indexOf(term) >= 0;
    });
    grid.innerHTML = list.map(card).join('');
    empty.hidden = list.length > 0;
  }
  render();
  window.hub = { render: render, games: games };
})();
