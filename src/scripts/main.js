AOS.init();

document.addEventListener('DOMContentLoaded', () => {
    const dataDoEvento = new Date ("Apr 16, 2026 00:00:00");
    const contador = document.getElementById('contador');

    function atualizaContador() {
        const agora = new Date();
        const diferenca = dataDoEvento - agora;

        if (diferenca <= 0) {
            contador.innerHTML = 'É hoje';
            clearInterval(intervalo);
            return;
        }

        const dias = Math.floor(diferenca / (1000 * 60 * 60 * 24));
        const horas = Math.floor((diferenca % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutos = Math.floor((diferenca % (1000 * 60 * 60)) / (1000 * 60));
        const segundos = Math.floor((diferenca % (1000 * 60)) / 1000);

        contador.classList.remove('contador--ativo');

        setTimeout(() => {
            contador.innerHTML = `<b>${dias}</b>d  <b>${horas}</b>h <b>${minutos}</b>m <b>${segundos}</b>s`;
            contador.classList.add('contador--ativo');
        }, 50);
    }

    atualizaContador();
    const intervalo = setInterval(atualizaContador, 1000);
});