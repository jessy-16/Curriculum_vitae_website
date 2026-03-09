console.log("Hello");
//Récupérer des éléments HTML
const messageBLaBLa = document.getElementById("message");
const counterText = document.getElementById("counter");

//afficher un profil quand on clique sur un bouton.
const displayprofilediv = document.getElementById("profileDiv");

//compteur
let count = 0;
//Fonction qui ajoute au compteur
function addOne(nbr) {
    count = count + nbr;
    counterText.textContent = count;


}

//Changer la photo du profil
const changePhotoBtn = document.getElementById("changePhotoBtn");
const profileImg = document.getElementById("profileImg");
const profileName = document.getElementById("profileName");

changePhotoBtn.addEventListener("click", function(){
    profileImg.src = "images/young_hoe.jpg";
    profileName.textContent = "Young Jessy";
});

//Sélection des compétences
const skillBadges = document.querySelectorAll(".bdg");
const selectedSkillText = document.getElementById("selectedSkillText")

skillBadges.forEach(function(badgeBlabla){
    badgeBlabla.addEventListener("click", function (){
        const isSelected = badgeBlabla.classList.contains("selected")

        skillBadges.forEach(function(totoBadge){
            totoBadge.classList.remove("selected")
        });

        if(isSelected){
            selectedSkillText.textContent = "Selected Skill: none";
        } else{
            badgeBlabla.classList.add("selected");
            selectedSkillText.textContent = "Selected skill: " + badgeBlabla.textContent;
        }
        badgeBlabla.classList.add("selecteed");

        selectedSkillText.textContent = "Selected skills :" + badgeBlabla.textContent;
    });   
});

        
