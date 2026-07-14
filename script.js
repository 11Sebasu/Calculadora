function calcularLatencia() {
        const hz = document.getElementById('hzInput').value;
        const resultadoParagraph=document.getElementById('hzResultado');

        if (hz > 0) {
            const ms = (1000 / hz).toFixed(2);
            resultadoParagraph.innerText = `Cada FPS tarda: ${ms} ms`;
            } else {
                resultadoParagraph.innerText = "Por favor, escriba un número mayor a 0";
                }
    }
    function calcularVicio() {
        const juego = document.getElementById('juegoSelect').value;
        const horasSemanales = document.getElementById('horasInput').value;
        const resultadoParagraph = document.getElementById('vicioResultado');
        if (horasSemanales >= 0) {
            const horasAnuales = horasSemanales * 52;
            const diasCompletos = (horasAnuales / 24). toFixed(1);
            resultadoParagraph.innerHTML = `Pasas <strong>${horasAnuales} horas</strong> al año jugando a ${juego}.<br> Eso equivale a <strong>${diasCompletos} dias enteros</strong> seguidos! 💀`;
            } else {
                resultadoParagraph.innerText = "Por favor, pon un número válido de horas.";
                }
                                    }