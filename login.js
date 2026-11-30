function validarLogin(e) {
  e.preventDefault();
  var usuario = document.getElementById('login-usuario').value;
  var senha = document.getElementById('login-senha').value;

  if (usuario == 'doador' && senha == 'doa#2026') {
    window.location.href = 'paginas/home.html';
  } else if (usuario == 'entidade' && senha == 'ent!2026') {
    window.location.href = 'paginas/ong-dashboard.html';
  } else if (usuario == 'admin' && senha == 'adm@2026') {
    window.location.href = 'paginas/admin-aprovacao.html';
  } else {
    document.getElementById('erro-login').style.display = 'block';
  }
}

function fazerLogout() {
  window.location.href = '../index.html';
}
