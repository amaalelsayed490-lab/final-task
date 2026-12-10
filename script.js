var btn = document.getElementById("welcome-btn");
var msg = document.getElementById("welcome-msg");

btn.addEventListener("click", function () {
    msg.textContent = "أهلًا بك في صفحتي البحثية عن لغة CSS ولمسات الجمال!";
    msg.hidden = false;
});
