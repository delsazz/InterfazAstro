const tipoTorneo = document.querySelector('#tipo-torneo');
const gruposTorneos = document.querySelectorAll('.grupo-torneos');
const mensajeFiltro = document.querySelector('#mensaje-filtro');
if (tipoTorneo) {
    const buscarTorneos = () => {
        gruposTorneos.forEach((grupo) => {
            grupo.hidden = tipoTorneo.value !== 'todos' &&  grupo.dataset.tipoTorneo !== tipoTorneo.value;     
        });
        if(mensajeFiltro) {
            mensajeFiltro.hidden = tipoTorneo.value !== '';
        }
    };
    tipoTorneo.addEventListener('change', buscarTorneos);
    buscarTorneos();
}

const formularioInscripcion = document.querySelector('#formulario form');
if(formularioInscripcion) {
    formularioInscripcion.addEventListener('submit', (event) => {
        event.preventDefault();
        alert('Formulario enviado');
        formularioInscripcion.reset();
    });
}