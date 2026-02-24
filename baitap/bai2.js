const playerNames = [
    "Messi",
    "Ronaldo",
    "Neymar",
    "De Bruyne",
    "Kante",
    "Van Dijk",
    "Alisson",
];

function getUpperNames(playerNames){
    let newArrays = playerNames.map(function(name){
        return name.toUpperCase();
    });
    return newArrays;
}
