const tipoTorneo = document.querySelector('#tipo-torneo');
const gruposTorneos = document.querySelectorAll('.grupo-torneos');
const mensajeFiltro = document.querySelector('#mensaje-filtro');
const buscarTorneos = () => {
    gruposTorneos.forEach((grupo) => {
        grupo.hidden = tipoTorneo.value !== 'todos' && grupo.dataset.tipoTorneo !== tipoTorneo.value;  
    });
    mensajeFiltro.hidden = tipoTorneo.value !== '';
};
tipoTorneo.addEventListener('change', buscarTorneos);
buscarTorneos();