const botaoV = document.getElementById('buttonVendedor');
const botaoC = document.getElementById('buttonCompetidor');
const formulario = document.getElementById('formulario');

document.addEventListener('DOMContentLoaded', function() {

    const formulario = document.getElementById('formulario');

    formulario.addEventListener('submit', function(event) {

        event.preventDefault();
        console.log("Botão clicado!");
        if (!formulario.checkValidity()) {
            formulario.reportValidity();
            return;
        }
        window.location.assign("insc_Real.html");
    });

});

botaoV.addEventListener('click', function() {
    window.location.href = 'insc_Vend.html';
});

botaoC.addEventListener('click', function() {
    window.location.href = 'insc_Comp.html';
});
