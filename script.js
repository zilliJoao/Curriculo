document.addEventListener("DOMContentLoaded", () => {

    // Botão com alert()
    document.getElementById("btnSaudacao").addEventListener("click", () => {
        alert("Olá! Obrigado por visitar meu currículo.");
    });

    // Mostrar / esconder texto extra
    const btnToggle = document.getElementById("btnToggleSobre");
    const sobreExtra = document.getElementById("sobreExtra");
    btnToggle.addEventListener("click", () => {
        sobreExtra.hidden = !sobreExtra.hidden;
        btnToggle.textContent = sobreExtra.hidden ? "+ Mostrar mais" : "− Esconder";
    });

    // Formulário: captura dados e altera conteúdo da página
    document.getElementById("formContato").addEventListener("submit", (evento) => {
        evento.preventDefault();
        const nome = document.getElementById("nome").value;
        document.getElementById("resultadoForm").innerText = `Obrigado, ${nome}! Em breve retorno.`;
        evento.target.reset();
    });

    // Contador de visitas com localStorage
    let visitas = parseInt(localStorage.getItem("visitas") || "0", 10) + 1;
    localStorage.setItem("visitas", visitas);
    document.getElementById("contadorVisitas").innerText = visitas;

    // Canvas: gráfico simples de habilidades
    const ctx = document.getElementById("skillChart").getContext("2d");
    const dados = [
        { nome: "Suporte", valor: 80 },
        { nome: "Organização", valor: 90 },
        { nome: "Lógica", valor: 65 },
    ];
    const largura = 500, altura = 220, base = altura - 30;

    dados.forEach((item, i) => {
        const x = i * 160 + 30;
        const h = (item.valor / 100) * (base - 20);
        ctx.fillStyle = "#ff6b35";
        ctx.fillRect(x, base - h, 100, h);
        ctx.fillStyle = "#fff";
        ctx.textAlign = "center";
        ctx.fillText(`${item.valor}%`, x + 50, base - h - 8);
        ctx.fillText(item.nome, x + 50, base + 16);
    });
});