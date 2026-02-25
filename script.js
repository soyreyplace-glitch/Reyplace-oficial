const noticias = [
    { t: "Éxito en Los Mochis", d: "Negocios en CP 81200 suben ventas con Google Maps." },
    { t: "Logística Reyplace", d: "Nuevas rutas internacionales desde Sinaloa activas." }
];
function cargarNoticias() {
    const container = document.getElementById('news-container');
    if(container) container.innerHTML = noticias.map(n => `<div class="news-card"><h4>${n.t}</h4><p>${n.d}</p></div>`).join('');
}
function toggleChat() { document.getElementById('chat-window').classList.toggle('hidden'); }
function handleSendMessage() {
    const input = document.getElementById('user-input');
    const content = document.getElementById('chat-content');
    if (!input.value.trim()) return;
    content.innerHTML += `<div class="user-msg">${input.value}</div>`;
    const val = input.value;
    input.value = "";
    setTimeout(() => {
        content.innerHTML += `<div class="bot-msg">¡Perfecto! Para ayudarte en el sector ${val}, contacta al Lic. Emmanuel:<a href="https://wa.me/526682523847?text=CP:${val}" class="btn-ws">WhatsApp Directo</a></div>`;
        content.scrollTop = content.scrollHeight;
    }, 1000);
}
window.onload = cargarNoticias;
