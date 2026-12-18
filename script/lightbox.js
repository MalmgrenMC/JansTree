// Minimal photo lightbox: links with rel="lightbox" open their image in a pop-up.
// Arrow keys or the buttons move between photos; Esc, the X or a click outside closes it.
document.addEventListener('DOMContentLoaded', function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('a[rel="lightbox"]'));
  if (!links.length) return;

  var dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.innerHTML =
    '<img alt=""><p></p><span class="lb-count"></span>' +
    '<button class="lb-close" aria-label="Close">&times;</button>' +
    '<button class="lb-prev" aria-label="Previous">&lsaquo;</button>' +
    '<button class="lb-next" aria-label="Next">&rsaquo;</button>';
  document.body.appendChild(dialog);

  var img = dialog.querySelector('img');
  var caption = dialog.querySelector('p');
  var count = dialog.querySelector('.lb-count');
  var current = 0;

  function show(i) {
    current = (i + links.length) % links.length;
    var link = links[current];
    var thumb = link.querySelector('img');
    var text = link.title || (thumb && thumb.alt) || '';
    img.src = link.href;
    img.alt = text;
    caption.textContent = text;
    count.textContent = (current + 1) + ' / ' + links.length;
    if (!dialog.open) dialog.showModal();
  }

  links.forEach(function (link, i) {
    link.addEventListener('click', function (e) { e.preventDefault(); show(i); });
  });
  dialog.querySelector('.lb-close').addEventListener('click', function () { dialog.close(); });
  dialog.querySelector('.lb-prev').addEventListener('click', function () { show(current - 1); });
  dialog.querySelector('.lb-next').addEventListener('click', function () { show(current + 1); });
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
});
