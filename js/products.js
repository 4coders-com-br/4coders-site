// Products page: screenshot lightbox. (Pronunciation lives in main.js so the
// homepage cards get it too.)
(function () {
  var box = document.getElementById('lightbox');
  if (!box) return;
  var img = box.querySelector('img');
  var cap = box.querySelector('figcaption');

  function open(src, caption) {
    img.src = src;
    img.alt = caption || '';
    cap.textContent = caption || '';
    box.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    box.classList.remove('is-open');
    img.src = '';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.shot').forEach(function (fig) {
    fig.addEventListener('click', function () {
      var i = fig.querySelector('img');
      var c = fig.querySelector('figcaption');
      open(i.getAttribute('data-full') || i.src, c ? c.textContent : i.alt);
    });
  });
  box.addEventListener('click', close);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && box.classList.contains('is-open')) close();
  });
})();
