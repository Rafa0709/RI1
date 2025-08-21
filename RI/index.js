const personagem1 = {
    nome:'Bruce Banner',
    codinome : 'Hulk',
    armaPrincipal : '',
    armaSecundaria : '',
    velocidade : 40,
    forca : 100,
    resistencia : 95,
    descricao: function(){
        return "Nome do personagem: " + this.nome + "\n"
            + "codinome: " + this.codinome + "\n"
            + "arma principal" + this.armaPrincipal + "\n"
            + "arma secundaria" + this.armaSecundaria + "\n"
            + "nivel de forca" + this.forca + "\n"
            + "nivel de velocidade" + this.velocidade + "\n"
            + "nivel de resistencia" + this.resistencia + "\n"
    }
}

const personagem2 = {
    nome:'Blade',
    codinome : 'Matador de vampiro',
    armaPrincipal : 'Espada',
    armaSecundaria : 'Doze',
    velocidade : 80,
    forca : 70,
    resistencia : 80,
    descricao: function(){
        return "Nome do personagem: " + this.nome + "\n"
            + "codinome: " + this.codinome + "\n"
            + "arma principal" + this.armaPrincipal + "\n"
            + "arma secundaria" + this.armaSecundaria + "\n"
            + "nivel de forca" + this.forca + "\n"
            + "nivel de velocidade" + this.velocidade + "\n"
            + "nivel de resistencia" + this.resistencia + "\n"
    }
}

const personagem3 = {
    nome:'Sentinela',
    codinome : 'Sete sóis',
    armaPrincipal : '',
    armaSecundaria : '',
    velocidade : 80,
    forca : 100,
    resistencia : 90,
    descricao: function(){
        return "Nome do personagem: " + this.nome + "\n"
            + "codinome: " + this.codinome + "\n"
            + "arma principal" + this.armaPrincipal + "\n"
            + "arma secundaria" + this.armaSecundaria + "\n"
            + "nivel de forca" + this.forca + "\n"
            + "nivel de velocidade" + this.velocidade + "\n"
            + "nivel de resistencia" + this.resistencia + "\n"
    }
}

const personagem4 = {
    nome:'Frank Castle',
    codinome : 'Justiceiro',
    armaPrincipal : 'Metralhadora',
    armaSecundaria : '.38',
    velocidade : 50,
    forca : 70,
    resistencia : 90,
    descricao: function(){
        return "Nome do personagem: " + this.nome + "\n"
            + "codinome: " + this.codinome + "\n"
            + "arma principal" + this.armaPrincipal + "\n"
            + "arma secundaria" + this.armaSecundaria + "\n"
            + "nivel de forca" + this.forca + "\n"
            + "nivel de velocidade" + this.velocidade + "\n"
            + "nivel de resistencia" + this.resistencia + "\n"
    }
}

const personagem5 = {
    nome:'Oliver Jonas Queen',
    codinome : 'Arqueiro verde',
    armaPrincipal : '',
    armaSecundaria : '',
    velocidade : 89,
    forca : 39,
    resistencia : 94,
    descricao: function(){
        return "Nome do personagem: " + this.nome + "\n"
            + "codinome: " + this.codinome + "\n"
            + "arma principal" + this.armaPrincipal + "\n"
            + "arma secundaria" + this.armaSecundaria + "\n"
            + "nivel de forca" + this.forca + "\n"
            + "nivel de velocidade" + this.velocidade + "\n"
            + "nivel de resistencia" + this.resistencia + "\n"
    }
}

const personagem6 = {
    nome:'Johann Shmidt',
    codinome : 'Caveira vermelha',
    armaPrincipal : '',
    armaSecundaria : '',
    velocidade : 30,
    forca : 50,
    resistencia : 40,
    descricao: function(){
        return "Nome do personagem: " + this.nome + "\n"
            + "codinome: " + this.codinome + "\n"
            + "arma principal" + this.armaPrincipal + "\n"
            + "arma secundaria" + this.armaSecundaria + "\n"
            + "nivel de forca" + this.forca + "\n"
            + "nivel de velocidade" + this.velocidade + "\n"
            + "nivel de resistencia" + this.resistencia + "\n"
    }
}

const personagem7 = {
    nome:'Logan',
    codinome : 'Wolverine',
    armaPrincipal : 'Garras',
    armaSecundaria : '',
    velocidade : 76,
    forca : 85,
    resistencia : 99,
    descricao: function(){
        return "Nome do personagem: " + this.nome + "\n"
            + "codinome: " + this.codinome + "\n"
            + "arma principal" + this.armaPrincipal + "\n"
            + "arma secundaria" + this.armaSecundaria + "\n"
            + "nivel de forca" + this.forca + "\n"
            + "nivel de velocidade" + this.velocidade + "\n"
            + "nivel de resistencia" + this.resistencia + "\n"
    }
}

const rival = {
    nome:'Thanos',
    codinome : 'Thanos',
    armaPrincipal : 'Manopla',
    armaSecundaria : '',
    velocidade : 60,
    forca : 90,
    resistencia : 95,
    descricao: function(){
        return "Nome do personagem: " + this.nome + "\n"
            + "codinome: " + this.codinome + "\n"
            + "arma principal" + this.armaPrincipal + "\n"
            + "arma secundaria" + this.armaSecundaria + "\n"
            + "nivel de forca" + this.forca + "\n"
            + "nivel de velocidade" + this.velocidade + "\n"
            + "nivel de resistencia" + this.resistencia + "\n"
    }
}

let meuArray = [];

meuArray.push(personagem1, personagem2, personagem3, personagem4, personagem5, personagem6, personagem7, rival);

for(let i=0; i<meuArray.length; i++){
    for(let j= i + 1; j<meuArray.length; j++){
        let p1= meuArray[i]
        let p2 = meuArray[j] 

        console.log("\n")
        console.log(`COMPARANDO ${p1.nome} X ${p2.nome}`);

        if(p1.forca>p2.forca){
            console.log(`${p1.nome} vence em força`)
        }

         else if(p1.forca == p2.forca)
            console.log('Empatam em forca')

        else{
            console.log(`${p2.nome} vence em força`)
        }

        if(p1.resistencia>p2.resistencia){
            console.log(`${p1.nome} vence em resistencia`)
        }

        else if(p1.resistencia == p2.resistencia)
            console.log('Empatam em resistencia')
        else{
            console.log(`${p2.nome} vence em resistencia`)
        }

        if(p1.velocidade>p2.velocidade){
            console.log(`${p1.nome} vence em velocidade`)
        }

        else if(p1.velocidade == p2.velocidade)
            console.log('Empatam em velocidade')
        else{
            console.log(`${p2.nome} vence em velocidade`)
        }
    }
}