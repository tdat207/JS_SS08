const players = [
  "Messi - Forward",
  "Ronaldo - Forward",
  "Neymar - Forward",
  "De Bruyne - Midfielder",
  "Kante - Midfielder",
  "Van Dijk - Defender",
  "Alisson - Goalkeeper",
];

function filterPlayersByPosition(position, players) {
    return players.filter(function(player) {
        return player.includes(position);
    });
}

let position = prompt("Nhập vị trí:");
let result = filterPlayersByPosition(position, players);
console.log(result);