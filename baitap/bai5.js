const players = [
  "Messi - Forward - 25 - 15",
  "Ronaldo - Forward - 30 - 10",
  "Neymar - Forward - 18 - 20",
  "De Bruyne - Midfielder - 8 - 25",
  "Kante - Midfielder - 2 - 5",
  "Van Dijk - Defender - 5 - 3",
  "Alisson - Goalkeeper - 0 - 1",
];

function reportTopPerformers(minPerformance, players) {

  const result = players
    .map(function(player) {
      const parts = player.split(" - ");
      const name = parts[0];
      const goals = Number(parts[2]);
      const assists = Number(parts[3]);
      const total = goals + assists;

      return name + " - " + total;
    })
    .filter(function(item) {
      const performance = Number(item.split(" - ")[1]);
      return performance >= minPerformance;
    });

  result.forEach(function(item) {
    const parts = item.split(" - ");
    console.log(parts[0] + ": " + parts[1]);
  });

  const totalSum = result.reduce(function(sum, item) {
    return sum + Number(item.split(" - ")[1]);
  }, 0);

  console.log("Tổng hiệu suất: " + totalSum);

  return totalSum;
}

reportTopPerformers(30, players);