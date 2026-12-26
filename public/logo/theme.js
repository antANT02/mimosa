// Carregue no <head>. Botão: <button onclick="toggleTheme()">Tema</button>
(function(){try{var t=localStorage.getItem('mimosa-theme');if(t)document.documentElement.dataset.theme=t}catch(e){}})();
function toggleTheme(){
  var r=document.documentElement;
  var dark=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
  r.dataset.theme=dark?'light':'dark';
  try{localStorage.setItem('mimosa-theme',r.dataset.theme)}catch(e){}
}
