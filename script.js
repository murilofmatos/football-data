async function fetchJsons() {
  res_bsa = await fetch("Brasileiro_SerieA.json");
  bsa = await res_bsa.json();
  res_bsb = await fetch("Brasileiro_SerieB.json");
  bsb = await res_bsb.json();
  res_bsc = await fetch("Brasileiro_SerieC.json");
  bsc = await res_bsc.json();
  res_bv = await fetch("Brasileiro_Variados.json");
  bv = await res_bv.json();
  return [bsa, bsb, bsc, bv];
}

function formatTeamName(name) {
  const splitedName = name.split(" ");
  let formatedName = splitedName[0];
  for (let i = 1; i < splitedName.length; i++) {
    formatedName += "_";
    formatedName += splitedName[i];
  }
  return formatedName;
}

async function getRandomTeam() {
  const teams = await fetchJsons();
  const division = teams[Math.floor(Math.random() * 4)];
  const team = division[Math.floor(Math.random() * division.length)];
  return team;
}

async function getTeamLogo() {
  const team = await getRandomTeam();
  const formatedName = formatTeamName(team.name);
  console.log(team);
  const res = await fetch(
    `https://en.wikipedia.org/api/rest_v1/page/summary/${formatedName}`
  );
  const data = await res.json();
  console.log(data);
  const logoPath = data.thumbnail.source;
  const img = document.createElement("img");
  img.src = logoPath;
  img.alt = team.name;
  document.body.appendChild(img);
}

getTeamLogo();
