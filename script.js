const API_URL = "https://api.spacexdata.com/v4/crew";
const container = document.getElementById("crew-container");
const filterBtn = document.getElementById("filter-btn");
const agencySelect = document.getElementById("agency");

let allCrew = [];

fetch(API_URL)
  .then(res => res.json())
  .then(data => {
    allCrew = data;
    renderCrew(data);
  });

function renderCrew(data) {
  container.innerHTML = "";

  data.forEach(member => {
    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${member.image}" alt="${member.name}">
      <h4>${member.name}</h4>
      <p class="showagency">${member.agency}</p>
      <a href="${member.wikipedia}" target="_blank" class="details">Детальніше</a>
    `;

    container.appendChild(card);
  });
}

filterBtn.addEventListener("click", () => {
  const selected = agencySelect.value;
  const filtered = allCrew.filter(person => person.agency === selected);
  renderCrew(filtered);
});
