function calcular() {
    let consumo = Number(document.getElementById("consumo").value);

    if (consumo <= 0) {
        document.getElementById("resultado").innerHTML =
            "Digite um valor válido!";
        return;
    }

    let economia = consumo * 0.30;

    document.getElementById("resultado").innerHTML =
        `Com irrigação inteligente, você pode economizar aproximadamente ${economia.toFixed(0)} litros de água por dia.`;
}
