function calcRank(victories, defeats) {

    let balance = victories - defeats;
        const ranks = [
        { nome: "Ferro", min: 0, max: 10 },
        { nome: "Bronze", min: 11, max: 20 },
        { nome: "Prata", min: 21, max: 50 },
        { nome: "Ouro", min: 51, max: 80 },
        { nome: "Diamante", min: 81, max: 90 },
        { nome: "Lendário", min: 91, max: 100 },
        { nome: "Imortal", min: 101, max: Infinity }
    ];
    let currentRank = ranks.find(rank => balance >= rank.min && balance <= rank.max);
    let results = [currentRank.nome, balance];
    return results;
}

    const result = calcRank(100, 5);
console.log(`O Herói tem de saldo de ${result[1]} está no nível de ${result[0]}`);