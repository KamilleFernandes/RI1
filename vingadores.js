class Personagem {
    constructor(nome, codinome, armaPrincipal, armaSecundaria, velocidade, forca, resistencia ) {
        this.nome = nome
        this.codinome = codinome
        this.armaPrincipal = armaPrincipal
        this.armaSecundaria = armaSecundaria
        this.velocidade = velocidade
        this.forca = forca
        this.resistencia = resistencia
         
    }

    descricao = function() {
        return "Nome do personagem: " + this.nome + "\n"
        + "Codinome do personagem: " + this.codinome + "\n"
        + "Arma principal: " + this.armaPrincipal + "\n"
        + "Arma secundária: " + this.armaSecundaria + "\n"
        + "Nível de velocidade: " + this.velocidade + "\n"
        + "Nível de força: " + this.forca + "\n"
        + "Nível de resistência: " + this.resistencia + "\n"
    }
}

const homemFerro = new Personagem ("Tony Stark", "Homem de Ferro", "Repulsores", "Outros dispositivos da Armadura Mark", 60, 60, 70)
const capitaoAmerica = new Personagem ("Steve Rogers", "Capitão América", "Escudo de Vibranium", "Força física", 60, 60, 70)
const thor = new Personagem ("Thor Odinson", "Thor", "Martelo Mjolnir", "Machado Stormbreaker", 80, 90, 80)
const hulk = new Personagem ("Bruce Banner", "Hulk", "Força Bruta", "Não possui arma", 40, 100, 90)
const viuvaNegra = new Personagem ("Natasha Romanoff", "Viúva Negra", "Pistola", "Bastão de Choque", 70, 30, 40)
const gaviaoArqueiro = new Personagem ("Clint Barton", "Gavião Arqueiro", "Arco e flecha", "Facas", 60, 30, 40)
const thanos = new Personagem ("Thanos", "Thanos", "Manopla do Infinito", "Espada de lâmina dupla", 70, 100, 100)
const homemAranhaFicouDeFora = true;

const personagens = [homemFerro, capitaoAmerica, thor, hulk, viuvaNegra, gaviaoArqueiro, thanos]

for(let i = 0; i < personagens.length; i++) {
    for (let j = i + 1; j <personagens.length; j++) {
        console.log ("==== " + personagens[i].nome + " VS " + personagens[j].nome + " ===")
        console.log (personagens[i].descricao())
        console.log (personagens[j].descricao())

        if (personagens[i].velocidade > personagens[j].velocidade){
            console.log(personagens[i].nome + " vence em velocidade!")

        }else if (personagens[j].velocidade > personagens[i].velocidade){
            console.log(personagens[j].nome + " vence em velocidade!")
            
        } else {
            console.log("Empate em velocidade!")
        }

        if (personagens[i].forca > personagens[j].forca){
            console.log(personagens[i].nome + " vence em força!")

        }else if (personagens[j].forca > personagens[i].forca){
            console.log(personagens[j].nome + " vence em força!")
            
        } else {
            console.log("Empate em força!")
        }

        if (personagens[i].resistencia > personagens[j].resistencia){
            console.log(personagens[i].nome + " vence em resistência!")

        }else if (personagens[j].resistencia > personagens[i].resistencia){
            console.log(personagens[j].nome + " vence em resistência!" + "\n")
            
        } else {
            console.log("Empate em resistência!")
        }


    }

}

