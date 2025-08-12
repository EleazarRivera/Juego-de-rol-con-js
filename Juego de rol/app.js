// Variables del juego
let xp = 0; // Experiencia del jugador
let health = 100; // Salud del jugador
let gold = 50; // Oro del jugador
let currentWeapon = 0; // Índice del arma actual
let fighting; // Índice del monstruo con el que está peleando
let monsterHealth; // Salud del monstruo
let inventory = ["stick"]; // Inventario del jugador, inicialmente tiene un palo

// Elementos del DOM que se utilizan para actualizar la interfaz
const button1 = document.querySelector('#button1');
const button2 = document.querySelector("#button2");
const button3 = document.querySelector("#button3");
const text = document.querySelector("#text");
const xpText = document.querySelector("#xpText");
const healthText = document.querySelector("#healthText");
const goldText = document.querySelector("#goldText");
const monsterStats = document.querySelector("#monsterStats");
const monsterName = document.querySelector("#monsterName");
const monsterHealthText = document.querySelector("#monsterHealth");

// Armas disponibles en el juego
const weapons = [
  { name: 'stick', power: 5 },
  { name: 'dagger', power: 30 },
  { name: 'claw hammer', power: 50 },
  { name: 'sword', power: 100 }
];

// Monstruos con sus características
const monsters = [
  { name: "slime", level: 2, health: 15 },
  { name: "fanged beast", level: 8, health: 60 },
  { name: "dragon", level: 20, health: 300 }
];

// Ubicaciones y sus botones
const locations = [
  {
    name: "town square",
    "button text": ["Go to store", "Go to cave", "Fight dragon"],
    "button functions": [goStore, goCave, fightDragon],
    text: "You are in the town square. You see a sign that says \"Store\"."
  },
  // Otras ubicaciones aquí...
];

// Función para actualizar la pantalla según la ubicación
function update(location) {
  monsterStats.style.display = "none"; // Oculta las estadísticas del monstruo
  button1.innerText = location["button text"][0];
  button2.innerText = location["button text"][1];
  button3.innerText = location["button text"][2];
  button1.onclick = location["button functions"][0];
  button2.onclick = location["button functions"][1];
  button3.onclick = location["button functions"][2];
  text.innerHTML = location.text;
}

// Funciones de las diferentes ubicaciones
function goTown() { update(locations[0]); }
function goStore() { update(locations[1]); }
function goCave() { update(locations[2]); }

// Comprar salud
function buyHealth() {
  if (gold >= 10) {
    gold -= 10; // Descuenta 10 de oro
    health += 10; // Suma 10 de salud
    goldText.innerText = gold; // Actualiza el oro
    healthText.innerText = health; // Actualiza la salud
  } else {
    text.innerText = "You do not have enough gold to buy health.";
  }
}

// Comprar arma
function buyWeapon() {
  if (currentWeapon < weapons.length - 1) {
    if (gold >= 30) {
      gold -= 30; // Descuenta 30 de oro
      currentWeapon++; // Cambia al siguiente arma
      goldText.innerText = gold; // Actualiza el oro
      let newWeapon = weapons[currentWeapon].name;
      text.innerText = "You now have a " + newWeapon + "."; // Muestra el nuevo arma
      inventory.push(newWeapon); // Agrega la nueva arma al inventario
      text.innerText += " In your inventory you have: " + inventory; // Muestra el inventario
    } else {
      text.innerText = "You do not have enough gold to buy a weapon.";
    }
  } else {
    text.innerText = "You already have the most powerful weapon!"; // Mensaje si ya tiene la mejor arma
    button2.innerText = "Sell weapon for 15 gold"; // Opción para vender el arma
    button2.onclick = sellWeapon;
  }
}

// Vender arma
function sellWeapon() {
  if (inventory.length > 1) { // Verifica que no se esté vendiendo el único arma
    gold += 15; // Incrementa el oro
    goldText.innerText = gold;
    let currentWeapon = inventory.shift(); // Vende el primer arma
    text.innerText = "You sold a " + currentWeapon + "."; // Muestra mensaje de venta
    text.innerText += " In your inventory you have: " + inventory; // Muestra inventario actualizado
  } else {
    text.innerText = "Don't sell your only weapon!";
  }
}

// Funciones para pelear con monstruos
function fightSlime() { fighting = 0; goFight(); }
function fightBeast() { fighting = 1; goFight(); }
function fightDragon() { fighting = 2; goFight(); }

// Función de lucha
function goFight() {
  update(locations[3]);
  monsterHealth = monsters[fighting].health; // Inicializa la salud del monstruo
  monsterStats.style.display = "block"; // Muestra las estadísticas del monstruo
  monsterName.innerText = monsters[fighting].name;
  monsterHealthText.innerText = monsterHealth;
}

// Función para atacar
function attack() {
  text.innerText = "The " + monsters[fighting].name + " attacks.";
  text.innerText += " You attack it with your " + weapons[currentWeapon].name + ".";
  health -= getMonsterAttackValue(monsters[fighting].level); // Calcula el daño del monstruo
  if (isMonsterHit()) {
    monsterHealth -= weapons[currentWeapon].power + Math.floor(Math.random() * xp) + 1; // Aplica el daño al monstruo
  } else {
    text.innerText += " You miss."; // Si falla el ataque
  }
  healthText.innerText = health;
  monsterHealthText.innerText = monsterHealth;
  if (health <= 0) { lose(); }
  else if (monsterHealth <= 0) {
    if (fighting === 2) { winGame(); }
    else { defeatMonster(); }
  }
  if (Math.random() <= .1 && inventory.length !== 1) {
    text.innerText += " Your " + inventory.pop() + " breaks."; // Si el arma se rompe
    currentWeapon--; // Desminuye el índice del arma
  }
}

// Función para obtener el valor de ataque del monstruo
function getMonsterAttackValue(level) {
  const hit = (level * 5) - (Math.floor(Math.random() * xp));
  console.log(hit);
  return hit > 0 ? hit : 0; // Retorna el daño que hace el monstruo
}

// Función para verificar si el monstruo fue golpeado
function isMonsterHit() {
  return Math.random() > .2 || health < 20; // Determina si el ataque fue exitoso
}

// Función para esquivar
function dodge() {
  text.innerText = "You dodge the attack from the " + monsters[fighting].name;
}

// Función cuando el jugador derrota al monstruo
function defeatMonster() {
  gold += Math.floor(monsters[fighting].level * 6.7); // Gana oro
  xp += monsters[fighting].level; // Gana experiencia
  goldText.innerText = gold; // Actualiza oro
  xpText.innerText = xp; // Actualiza experiencia
  update(locations[4]);
}

// Función cuando el jugador muere
function lose() {
  update(locations[5]);
}

// Función cuando el jugador gana el juego
function winGame() {
  update(locations[6]);
}

// Función para reiniciar el juego
function restart() {
  xp = 0;
  health = 100;
  gold = 50;
  currentWeapon = 0;
  inventory = ["stick"];
  goldText.innerText = gold;
  healthText.innerText = health;
  xpText.innerText = xp;
  goTown();
}

// Función para el easter egg
function easterEgg() {
  update(locations[7]);
}

// Función para el juego de adivinanza de números
function pickTwo() {
  pick(2);
}

function pickEight() {
  pick(8);
}

// Función que ejecuta el juego de números aleatorios
function pick(guess) {
  const numbers = [];
  while (numbers.length < 10) {
    numbers.push(Math.floor(Math.random() * 11)); // Genera 10 números aleatorios
  }
  text.innerText = "You picked " + guess + ". Here are the random numbers:\n";
  for (let i = 0; i < 10; i++) {
    text.innerText += numbers[i] + "\n"; // Muestra los números generados
  }
  if (numbers.includes(guess)) {
    text.innerText += "Right! You win 20 gold!"; // Si acertó el número
    gold += 20; // Incrementa el oro
    goldText.innerText = gold; // Actualiza el oro
  } else {
    text.innerText += "Wrong! You lose 10 health!"; // Si falló el número
    health -= 10; // Reduce la salud
    healthText.innerText = health; // Actualiza la salud
    if (health <= 0) {
      lose(); // Si se muere, muestra la pantalla de derrota
    }
  }
}
