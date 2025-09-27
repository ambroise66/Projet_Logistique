// Validation client côté : vérifie que les mots de passe correspondent et gère l'affichage d'erreur.
(function(){
  var form = document.getElementById('registerForm');
  if(!form) return;

  var pwd = document.getElementById('password');
  var conf = document.getElementById('confirm');
  var err = document.getElementById('errorMsg');

  function showError(msg){
    err.style.display = 'block';
    err.textContent = msg;
    if(pwd) pwd.classList.add('is-invalid');
    if(conf) conf.classList.add('is-invalid');
  }
  function clearError(){
    err.style.display = 'none';
    err.textContent = '';
    if(pwd) pwd.classList.remove('is-invalid');
    if(conf) conf.classList.remove('is-invalid');
  }

  form.addEventListener('submit', function(e){
    clearError();
    // basic checks
    if(!pwd || !conf) return;
    if(pwd.value.length < 6){
      e.preventDefault();
      showError('Le mot de passe doit contenir au moins 6 caractères.');
      pwd.focus();
      return;
    }
    if(pwd.value !== conf.value){
      e.preventDefault();
      showError('Les mots de passe ne correspondent pas.');
      conf.focus();
      return;
    }
    // allow submit (demo). En production : valider côté serveur également.
  });

  // clear error while typing
  [pwd, conf].forEach(function(el){
    if(!el) return;
    el.addEventListener('input', function(){ clearError(); });
  });
})();