(function () {
  // 回到最上按鈕：往下捲動後才出現
  var btn = document.querySelector('.to-top');
  if (btn) {
    var update = function () { btn.classList.toggle('show', window.scrollY > 400); };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  // Email：在瀏覽器裡才組合出完整信箱，原始碼中不出現完整地址
  document.querySelectorAll('.js-email').forEach(function (a) {
    var addr = a.getAttribute('data-user') + '@' + a.getAttribute('data-domain');
    a.href = 'mailto:' + addr;
    a.textContent = addr;
  });
})();
