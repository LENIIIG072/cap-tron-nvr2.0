let currentUser = null;
let userPoints = 0;
let userPass = "Standard";
let usedCodes = JSON.parse(localStorage.getItem("usedCodes")) || [];

// Inscription
document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  if(localStorage.getItem(username)) {
    alert("Ce nom d'utilisateur est déjà utilisé !");
    return;
  }

  localStorage.setItem(username, JSON.stringify({
    password: password,
    pass: "Standard",
    coins: 0,
    inventory: []
  }));

  document.getElementById("message").innerText = "Inscription réussie !";
});

// Connexion
document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();
  let username = document.getElementById("loginUsername").value;
  let password = document.getElementById("loginPassword").value;

  let userData = JSON.parse(localStorage.getItem(username));

  if(userData && userData.password === password) {
    currentUser = username;
    userPoints = userData.coins;
    userPass = userData.pass;

    document.getElementById("message").innerText = "";
    document.getElementById("welcomeText").innerText = "Bienvenue " + username;
    document.getElementById("welcomeText").classList.remove("yellowText", "glitch", "rainbowText");

    if(userPass === "Premium") {
      document.getElementById("welcomeText").classList.add("yellowText");
    } else if(userPass.includes("Contrebande")) {
      document.getElementById("welcomeText").classList.add("glitch");
    } else if(userPass === "Admin") {
      document.getElementById("welcomeText").classList.add("rainbowText");
      document.getElementById("adminPanel").style.display = "block";
    }

    document.getElementById("accountName").innerText = "Mon nom : " + currentUser;
    document.getElementById("accountPassword").innerText = "Mot de passe : " + userData.password;
    document.getElementById("accountEmail").innerText = "Email : (non défini)";

    updateInfo();
    document.getElementById("welcomeBox").style.display = "block";
  } else {
    document.getElementById("message").innerText = "Nom d'utilisateur ou mot de passe incorrect.";
  }
});

// Déconnexion
document.getElementById("btnLogout").addEventListener("click", function() {
  currentUser = null;
  document.getElementById("welcomeBox").style.display = "none";
  document.getElementById("adminPanel").style.display = "none";
  document.getElementById("message").innerText = "Vous êtes déconnecté.";
});

// Redeem code
document.getElementById("btnRedeem").addEventListener("click", function() {
  let code = document.getElementById("redeemCode").value;

  if(usedCodes.includes(code)) {
    alert("Ce code a déjà été utilisé !");
    return;
  }

  if(code === "P3310pass") {
    userPass = "Premium";
    userPoints += 45;
    document.getElementById("welcomeText").classList.add("yellowText");
    alert("Code P3310pass activé !");
  } else if(code === "BONUS123") {
    userPoints += 5;
    alert("Code BONUS123 activé !");
  } else if(code === "P33810QQL") {
    userPass = "Contrebande (glitch violet)";
    userPoints += 100967;
    document.getElementById("welcomeText").classList.add("glitch");
    alert("Code P33810QQL activé !");
  } else if(code === "@QL4P4U03849") {
    userPass = "Admin";
    document.getElementById("welcomeText").classList.add("rainbowText");
    document.getElementById("adminPanel").style.display = "block";
    alert("Code Admin activé ! Vous êtes maintenant administrateur.");
  } else {
    alert("Code invalide.");
    return;
  }

  usedCodes.push(code);
  localStorage.setItem("usedCodes", JSON.stringify(usedCodes));

  let userData = JSON.parse(localStorage.getItem(currentUser));
  userData.pass = userPass;
  userData.coins = userPoints;
  localStorage.setItem(currentUser, JSON.stringify(userData));

  updateInfo();
});

// Acheter Rallye
document.getElementById("btnRallye").addEventListener("click", function() {
  if(currentUser) {
    userPoints += 10;
    alert("Rallye acheté ! +10 coins.");
    updateInfo();

    let userData = JSON.parse(localStorage.getItem(currentUser));
    userData.coins = userPoints;
    userData.inventory.push("Rallye de maths");
    localStorage.setItem(currentUser, JSON.stringify(userData));
  } else {
    alert("Veuillez vous connecter pour acheter un rallye.");
  }
});

// Inventaire
document.getElementById("btnInventory").addEventListener("click", function() {
  if(currentUser) {
    let userData = JSON.parse(localStorage.getItem(currentUser));
    let inventory = userData.inventory || [];
    let list = document.getElementById("inventoryList");
    list.innerHTML = "";
    inventory.forEach(item => {
      let li = document.createElement("li");
      li.textContent = item;
      list.appendChild(li);
    });
    document.getElementById("inventoryBox").style.display = "block";
  } else {
    alert("Veuillez vous connecter pour voir l'inventaire.");
  }
});

// Reset via Admin Panel
document.getElementById("btnResetAdmin").addEventListener("click", function() {
  localStorage.clear();
  alert("Toutes les données ont été effacées par l'admin !");
  currentUser = null;
  userPoints = 0;
  userPass = "Standard";
  usedCodes = [];
  document.getElementById("welcomeBox").style.display = "none";
  document.getElementById("adminPanel").style.display = "none";
  document.getElementById("message").innerText = "Données réinitialisées.";
});

// Système d’annonce globale
document.getElementById("btnSendAnnouncement").addEventListener("click", function() {
  let announcement = document.getElementById("globalAnnouncement").value;
  if(announcement.trim() !== "") {
    document.getElementById("announcementArea").innerText = announcement;
    localStorage.setItem("globalAnnouncement", announcement);
  }
});

// Charger annonce globale au démarrage
window.addEventListener("load", function() {
  let savedAnnouncement = localStorage.getItem("globalAnnouncement");
  if(savedAnnouncement) {
    document.getElementById("announcementArea").innerText = savedAnnouncement;
  }
});

// Mise à jour infos
function updateInfo() {
  document.getElementById("infoUser").innerText = "User name : " + currentUser;
  document.getElementById("infoPass").innerText = "Pass saisonnière : " + userPass;
  document.getElementById("infoCoins").innerText = "Coins : " + userPoints;
}