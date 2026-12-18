// Fills in Janice's e-mail address on links with class "js-email".
// The address is assembled in the browser so simple spam-bots scanning the HTML don't find it.
document.addEventListener('DOMContentLoaded', function () {
  var user = String.fromCharCode(106, 97, 110, 105, 99, 101, 46, 102, 97, 117, 108, 99, 111, 110, 101, 114);
  var host = String.fromCharCode(103, 109, 97, 105, 108, 46, 99, 111, 109);
  document.querySelectorAll('a.js-email').forEach(function (a) {
    a.href = 'mailto:' + user + '@' + host;
  });
});
