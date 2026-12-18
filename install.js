/* Instalar ANTES de iniciar sessão (padrão do Tiago, 18/12/2026): no iOS a app instalada tem a sua própria sessão,
   por isso um login feito primeiro no Safari teria de ser repetido na app. O ecrã de login abre com
   "1. Primeiro, instala" e só depois "2. Inicia sessão".
   - Android/desktop (beforeinstallprompt): botão "Instalar" de um toque.
   - iPhone/iPad no Safari, Chrome, Edge, Firefox: passos com os ícones certos (e seta no iPhone).
   - Dentro do Gmail, WhatsApp, LinkedIn…: "Abrir no Safari".
   - Já aberta como app: não mostra nada.
   ?install=safari|chrome|inapp força o bloco iOS, para testes. */
(function(){
  var ua = navigator.userAgent, Q = new URLSearchParams(location.search);
  var force = Q.has('install') ? (Q.get('install') || 'safari') : '';
  var ipad = /iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var ios = !!force || /iPhone|iPod/.test(ua) || ipad;
  var inapp = force ? force === 'inapp' : /GSA\/|FBAN|FBAV|Instagram|Line\/|Snapchat|Twitter|LinkedInApp|MicroMessenger|WhatsApp/.test(ua);
  var other = force ? force === 'chrome' : /CriOS|FxiOS|EdgiOS/.test(ua);
  var standalone = navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
  if (standalone && !force) return;

  var ask = null;
  var SHARE = '<svg class="ico" viewBox="0 0 24 24" aria-label="Partilhar" role="img"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M8 10H6v11h12V10h-2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var MORE = '<svg class="ico" viewBox="0 0 24 24" aria-label="Mais" role="img"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>';
  var PAGE = '<svg class="ico pag" viewBox="0 0 24 24" aria-label="ícone da página" role="img"><path d="M4 7h6M4 12h16M4 17h11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><rect x="13" y="4" width="7" height="5" rx="1.5" fill="currentColor" stroke="none"/></svg>';
  var ADD = '<svg class="ico" viewBox="0 0 24 24" aria-label="Adicionar" role="img"><rect x="3.5" y="3.5" width="17" height="17" rx="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 8v8M8 12h8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';

  function steps(){
    if (inapp) return '<ol><li>Esta página abriu dentro de outra app, que não a consegue instalar.</li>' +
      '<li><button type="button" class="btn btn-primary" id="install-safari">Abrir no Safari</button></li>' +
      '<li>No Safari, volta a esta página.</li></ol>';
    if (other) return '<ol><li>Toca em Partilhar ' + SHARE + ' na barra de endereço (canto superior direito).</li>' +
      '<li>Escolhe "Adicionar ao ecrã principal" ' + ADD + ' (desce na lista se não a vires).</li>' +
      '<li>Toca em "Adicionar". A app fica com o seu próprio ícone.</li></ol>';
    if (ipad) return '<ol><li>Toca em Partilhar ' + SHARE + ' no topo, junto ao endereço (ou primeiro no ícone ' + PAGE + ' dentro do endereço).</li>' +
      '<li>Escolhe "Adicionar ao ecrã principal" ' + ADD + ' (desce na lista se não a vires).</li>' +
      '<li>Toca em "Adicionar". A app fica com o seu próprio ícone.</li></ol>';
    return '<ol><li>Na barra do Safari, em baixo, toca no ícone ' + PAGE + ' <b>à esquerda do endereço</b>. Se vires ' + MORE + ', podes tocar aí.</li>' +
      '<li>No menu, toca em "Partilhar" ' + SHARE + '; depois desce na lista e escolhe "Adicionar ao ecrã principal" ' + ADD + '.</li>' +
      '<li>Toca em "Adicionar". A app fica com o seu próprio ícone, abre sem as barras do Safari e funciona offline.</li></ol>' +
      '<p class="install-note">Se a tua barra mostra logo o botão Partilhar ' + SHARE + ', toca nele e segue do passo 2. Não vês nada disto? Abre este endereço no Safari (não dentro do WhatsApp ou do Gmail).</p>';
  }

  function remove(){
    var b = document.getElementById('install-first'); if (b) b.remove();
  }

  function render(){
    var host = document.getElementById('login-google');
    if (!host || document.getElementById('install-first')) return;
    var d = document.createElement('div');
    d.id = 'install-first';
    d.innerHTML = '<p class="install-title">1. Primeiro, instala o Castelo de Bode neste telemóvel</p>' +
      '<p class="install-sub">A app instalada guarda a sua própria sessão: instala primeiro e inicia sessão a partir do ícone no ecrã principal.</p>' +
      (ios ? steps() : '<button type="button" class="btn btn-secondary" id="install-btn">Instalar</button>') +
      '<p class="install-title">2. Depois, inicia sessão</p>';
    host.prepend(d);
    var b = document.getElementById('install-btn');
    if (b) b.onclick = function(){
      if (!ask) return;
      var e = ask; e.prompt();
      e.userChoice.then(function(r){ if (r.outcome === 'accepted'){ ask = null; remove(); } }).catch(function(){});
    };
    var s = document.getElementById('install-safari');
    if (s) s.onclick = function(){ location.href = 'x-safari-' + location.href; };
  }

  function ready(fn){
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn();
  }

  window.addEventListener('beforeinstallprompt', function(e){
    e.preventDefault(); ask = e; ready(render);
  });
  window.addEventListener('appinstalled', function(){ ask = null; remove(); });
  if (ios) ready(render);
})();
