(function () {
  // Flowers in the corners
  function bloom(n, dist, r, fill, stroke, center, cr) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var a = i * 2 * Math.PI / n - Math.PI / 2;
      s += '<circle cx="' + (50 + Math.cos(a) * dist) + '" cy="' + (50 + Math.sin(a) * dist) + '" r="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="2"/>';
    }
    return s + '<circle cx="50" cy="50" r="' + cr + '" fill="' + center + '"/>';
  }
  var items = [
    ['top:-40px;left:-30px;width:190px', bloom(5, 22, 20, '#fcd0de', 'none', '#f48fb1', 11) + '<path d="M50 70C42 110 20 130 0 150" stroke="#f48fb1" stroke-width="3" fill="none"/>'],
    ['top:70px;right:6%;width:72px', bloom(4, 18, 17, '#fdc3d4', 'none', '#fde9a8', 9)],
    ['bottom:16%;left:6%;width:60px', bloom(4, 18, 16, 'none', '#f7a9c2', '#f48fb1', 7)],
    ['bottom:-40px;right:-30px;width:190px', bloom(5, 22, 20, '#fcd0de', 'none', '#e57fa0', 13)]
  ];
  var d = document.createElement('div');
  d.className = 'decor';
  d.setAttribute('aria-hidden', 'true');
  d.innerHTML = items.map(function (it) {
    return '<svg viewBox="0 0 100 100" style="' + it[0] + '">' + it[1] + '</svg>';
  }).join('');
  document.body.prepend(d);

  // Photos: finds photos/photo1.jpg ... photo4 (jpg, jpeg or png), or shows a pink placeholder
  var exts = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG'];
  document.querySelectorAll('img[data-photo]').forEach(function (img) {
    var n = img.dataset.photo, i = 0;
    function next() {
      if (i < exts.length) { img.src = 'photos/photo' + n + '.' + exts[i++]; return; }
      img.onerror = null;
      img.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500"><rect width="400" height="500" fill="#fde7ef"/><text x="200" y="260" font-family="Georgia" font-size="28" fill="#d6457a" text-anchor="middle">Photo ' + n + '</text></svg>');
    }
    img.onerror = next;
    next();
  });
})();
