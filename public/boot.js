/* Show a message when the app module does not start. */
window.setTimeout(function checkAppReady() {
  var app = document.getElementById('app');
  if (!app || !app.dataset.ready) {
    var box = document.getElementById('boot-error');
    if (box) box.hidden = false;
  }
}, 5000);
