class Personagem {
    #hp

    constructor(nome, classe, psVida) {
        this.nome = nome
        this.classe = classe
        this.#hp = psVida
    }

    atacar(atkPower) {
        const intensidade = atkPower >= 100 ? "forte" : "fraco"
        console.log(`${this.nome} atacou com ${atkPower} pontos de força, isso foi ${intensidade}!`)
    }

    info() {
        console.log("==============================")
        console.log(`Nome: ${this.nome}`)
        console.log(`Classe: ${this.classe}`)
        console.log(`Pontos de Saúde: ${this.#hp}`)
        console.log("==============================")
    }
}

module.exports = Personagem
