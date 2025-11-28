function gerarDiasDaSemana() {
    const diaDaSemana = new Date().toLocaleDateString("pt-Br", {
        weekday: "long"
    });
    const data = new Date().toLocaleDateString("pt-BR")
    console.log(data);
    const hora = new Date().toLocaleTimeString("pt-BR", {
        hour: "numeric",
        minute: "numeric"
    })

    const dataCompleta = `${diaDaSemana} (${data}) às ${hora}`

    return dataCompleta
}

export default gerarDiasDaSemana;