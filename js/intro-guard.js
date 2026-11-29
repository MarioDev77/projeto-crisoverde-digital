/* Roda no <head>, antes da primeira pintura. Esconde a vinheta se:
   - já foi vista nesta sessão, ou
   - a pessoa prefere movimento reduzido (a vinheta simplesmente não aparece).
   ?intro=1 força a exibição (útil para revisar). Caso contrário, segura a entrada
   do hero até a vinheta sair (ver style/intro.css). */
(function () {
  var reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var forced = /[?&]intro=1(&|$)/.test(location.search);
  var seen = false;
  try { seen = !!sessionStorage.getItem('crisoverde:intro-seen'); } catch (e) {}

  var root = document.documentElement;
  if (!forced && (reduced || seen)) {
    root.classList.add('cv-intro-skip');
  } else {
    root.classList.add('cv-intro-active');
    // garantia (alinhada à rede de segurança do CSS)
    setTimeout(function () { root.classList.remove('cv-intro-active'); }, 2200);
  }
})();
