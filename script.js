const buttonStart = document.getElementById("buttonStart");

let companyLogo = document.getElementById("companyLogo");
let companyName = document.getElementById("companyName");
let companyNumber = document.getElementById("companyNumber");

const fillProgress = document.getElementById("fillProgress");
const progressPercents = document.getElementById("progressPercents");

const buttonLeft = document.getElementById("buttonCompanyLeft");
const buttonRemained = document.getElementById("buttonCompanyRemained");
const buttonReplay = document.getElementById("buttonReplay");

const logoContainer = document.getElementById("logoContainer");

const textStatusAnswer = document.getElementById("textStatusAnswer");

const audioCorrectAnswer = new Audio("./audio/correct_answer.wav");
const audioWrongAnswer = new Audio("./audio/wrong_answer.wav");
const audioFinishGame = new Audio("./audio/game_finished.wav");

let canClick = true;

const companies = [
    {name: "Hochland", logo: "./iconsCompanies/hochland.webp", answer: "remained"},
{name: "Philip Morris", logo: "./iconsCompanies/philip_moris.webp", answer: "remained"},
{name: "PepsiCo", logo: "./iconsCompanies/pepsiCo.webp", answer: "remained"},
{name: "Mars", logo: "./iconsCompanies/mars.webp", answer: "remained"},
{name: "LG", logo: "./iconsCompanies/lg.webp", answer: "remained"},
{name: "Ferrero", logo: "./iconsCompanies/ferrero.webp", answer: "remained"},
{name: "L'Oréal", logo: "./iconsCompanies/loreal.webp", answer: "remained"},
{name: "Hayat Holding", logo: "./iconsCompanies/hayat_holding.webp", answer: "remained"},
{name: "Philips", logo: "./iconsCompanies/philips.webp", answer: "remained"},
{name: "Emirates Airlines", logo: "./iconsCompanies/emirates_airlines.webp", answer: "remained"},
{name: "Haval", logo: "./iconsCompanies/haval.webp", answer: "remained"},
{name: "Japan Tobacco", logo: "./iconsCompanies/japan_tobacco.webp", answer: "remained"},
{name: "Huawei", logo: "./iconsCompanies/huawei.webp", answer: "remained"},
{name: "Beko", logo: "./iconsCompanies/beko.webp", answer: "remained"},
{name: "Pornhub", logo: "./iconsCompanies/pornhub.webp", answer: "remained"},
{name: "Studio Ghibli", logo: "./iconsCompanies/studio_ghibli.webp", answer: "remained"},
{name: "Lacoste", logo: "./iconsCompanies/lacoste.webp", answer: "remained"},
{name: "GUESS", logo: "./iconsCompanies/guess.webp", answer: "remained"},
{name: "Diesel", logo: "./iconsCompanies/diesel.webp", answer: "remained"},
{name: "Valve", logo: "./iconsCompanies/valve.webp", answer: "remained"},
{name: "Steam", logo: "./iconsCompanies/steam.webp", answer: "remained"},
{name: "Bonduelle", logo: "./iconsCompanies/bonduelle.webp", answer: "remained"},
{name: "LOTTE", logo: "./iconsCompanies/lotte.webp", answer: "remained"},
{name: "Monster Energy", logo: "./iconsCompanies/monster_energy.webp", answer: "remained"},
{name: "Red Bull", logo: "./iconsCompanies/red_bull.webp", answer: "remained"},
{name: "Forbes", logo: "./iconsCompanies/forbes.webp", answer: "remained"},
{name: "Zoom", logo: "./iconsCompanies/zoom.webp", answer: "remained"},
{name: "Bybit", logo: "./iconsCompanies/bybit.webp", answer: "remained"},
{name: "Raiffeisen Bank", logo: "./iconsCompanies/raiffeisen_bank.webp", answer: "remained"},
{name: "Boggi", logo: "./iconsCompanies/boggi.webp", answer: "remained"},
{name: "Eblan", logo: "./iconsCompanies/eblan.webp", answer: "remained"},
{name: "Gillette", logo: "./iconsCompanies/gillette.webp", answer: "remained"},
{name: "Pirelli", logo: "./iconsCompanies/pirelli.webp", answer: "remained"},
{name: "ECCO", logo: "./iconsCompanies/ecco.webp", answer: "remained"},
{name: "Aviasales", logo: "./iconsCompanies/aviasales.webp", answer: "remained"},
{name: "Nestlé", logo: "./iconsCompanies/nestle.webp", answer: "remained"},
{name: "Chery", logo: "./iconsCompanies/chery.webp", answer: "remained"},
{name: "Pfizer", logo: "./iconsCompanies/pfizer.webp", answer: "remained"},
{name: "Bayer", logo: "./iconsCompanies/bayer.webp", answer: "remained"},
{name: "AstraZeneca", logo: "./iconsCompanies/astrazeneca.webp", answer: "remained"},
{name: "Kappa", logo: "./iconsCompanies/kappa.webp", answer: "remained"},
{name: "Geely", logo: "./iconsCompanies/geely.webp", answer: "remained"},
{name: "METRO", logo: "./iconsCompanies/metro.webp", answer: "remained"},
{name: "Great Wall Motor", logo: "./iconsCompanies/great_wall_motor.webp", answer: "remained"},
{name: "Ehrmann", logo: "./iconsCompanies/ehrmann.webp", answer: "remained"},
{name: "Calzedonia", logo: "./iconsCompanies/calzedonia.webp", answer: "remained"},
{name: "Ritter Sport", logo: "./iconsCompanies/ritter_sport.webp", answer: "remained"},
{name: "Tom Tailor", logo: "./iconsCompanies/tom_tailor.webp", answer: "remained"},
{name: "BIC", logo: "./iconsCompanies/bic.webp", answer: "remained"},
{name: "Razer", logo: "./iconsCompanies/razer.webp", answer: "remained"},
    {name: "McDonald's", logo: "./iconsCompanies/mcdonalds.webp", answer: "left"},
    {name: "OBI", logo: "./iconsCompanies/obi.webp", answer: "left"},
    {name: "International Paper", logo: "./iconsCompanies/international_paper.webp", answer: "left"},
    {name: "Carlsberg", logo: "./iconsCompanies/carlsberg.webp", answer: "left"},
    {name: "Danone", logo: "./iconsCompanies/danone.webp", answer: "left"},
    {name: "Shell", logo: "./iconsCompanies/shell.webp", answer: "left"},
    {name: "Heineken", logo: "./iconsCompanies/heineken.webp", answer: "left"},
    {name: "Ford", logo: "./iconsCompanies/ford.webp", answer: "left"},
    {name: "IKEA", logo: "./iconsCompanies/ikea.webp", answer: "left"},
    {name: "Renault Group", logo: "./iconsCompanies/renault_group.webp", answer: "left"},
    {name: "Volvo Cars", logo: "./iconsCompanies/volvo_cars.webp", answer: "left"},
    {name: "Helly Hansen", logo: "./iconsCompanies/helly_hansen.webp", answer: "left"},
    {name: "Bosch", logo: "./iconsCompanies/bosch.webp", answer: "left"},
    {name: "Jaguar Land Rover", logo: "./iconsCompanies/jaguar_land_rover.webp", answer: "left"},
    {name: "The Michelin Group", logo: "./iconsCompanies/the_michelin_group.webp", answer: "left"},
    {name: "Jack Wolfskin", logo: "./iconsCompanies/jack_wolfskin.webp", answer: "left"},
    {name: "Mercedes-Benz Group", logo: "./iconsCompanies/mercedes_benz_group.webp", answer: "left"},
    {name: "Gameloft", logo: "./iconsCompanies/gameloft.webp", answer: "left"},
    {name: "Moncler", logo: "./iconsCompanies/moncler.webp", answer: "left"},
    {name: "Airbus", logo: "./iconsCompanies/airbus.webp", answer: "left"},
    {name: "Dyson", logo: "./iconsCompanies/dyson.webp", answer: "left"},
    {name: "Electronic Arts", logo: "./iconsCompanies/electronic_arts.webp", answer: "left"},
    {name: "H&M", logo: "./iconsCompanies/hm.webp", answer: "left"},
    {name: "Nokia", logo: "./iconsCompanies/nokia.webp", answer: "left"},
    {name: "Nvidia", logo: "./iconsCompanies/nvidia.webp", answer: "left"},
    {name: "Spotify", logo: "./iconsCompanies/spotify.webp", answer: "left"},
    {name: "Starbucks", logo: "./iconsCompanies/starbucks.webp", answer: "left"},
    {name: "Uber", logo: "./iconsCompanies/uber.webp", answer: "left"},
    {name: "ING Bank", logo: "./iconsCompanies/ing_bank.webp", answer: "left"},
    {name: "Amazon", logo: "./iconsCompanies/amazon.webp", answer: "left"},
    {name: "Mastercard", logo: "./iconsCompanies/mastercard.webp", answer: "left"},
    {name: "Adidas", logo: "./iconsCompanies/adidas.webp", answer: "left"},
    {name: "Nike", logo: "./iconsCompanies/nike.webp", answer: "left"},
    {name: "Puma", logo: "./iconsCompanies/puma.webp", answer: "left"},
    {name: "Airbnb", logo: "./iconsCompanies/airbnb.webp", answer: "left"},
    {name: "Apple", logo: "./iconsCompanies/apple.webp", answer: "left"},
    {name: "HP Inc.", logo: "./iconsCompanies/hp_inc.webp", answer: "left"},
    {name: "Netflix", logo: "./iconsCompanies/netflix.webp", answer: "left"},
    {name: "Bernard", logo: "./iconsCompanies/bernard.webp", answer: "left"},
    {name: "Bombardier", logo: "./iconsCompanies/bombardier.webp", answer: "left"},
    {name: "LEGO", logo: "./iconsCompanies/lego.webp", answer: "left"},
    {name: "Paramount", logo: "./iconsCompanies/paramount.webp", answer: "left"},
    {name: "PayPal", logo: "./iconsCompanies/paypal.webp", answer: "left"},
    {name: "Rolex", logo: "./iconsCompanies/rolex.webp", answer: "left"},
    {name: "Shopify", logo: "./iconsCompanies/shopify.webp", answer: "left"},
    {name: "Take-Two Interactive", logo: "./iconsCompanies/take_two_interactive.webp", answer: "left"},
    {name: "Under Armour", logo: "./iconsCompanies/under_armour.webp", answer: "left"},
    {name: "UNIQLO", logo: "./iconsCompanies/uniqlo.webp", answer: "left"},
    {name: "Visa", logo: "./iconsCompanies/visa.webp", answer: "left"},
    {name: "Swarovski", logo: "./iconsCompanies/swarovski.webp", answer: "left"}
];

let currentCompany = 0;
let numberCompany = 1
let progress = 1;

let rightAnswer = 0;
let wrongAnswer = 0;
let series = 0;
let bestSeries = 0;

shuffleCompanies();

buttonStart.addEventListener("click",function(){
    document.getElementById("welcomePage").style.display = "none";
    document.getElementById("gamePage").style.display = "flex";
})

companyNumber.textContent = "Компания " + numberCompany + "/100";

companyLogo.src = companies[currentCompany].logo;
companyName.textContent = companies[currentCompany].name;


buttonRemained.addEventListener("click",function(){
    checkAnswer("remained")
});
buttonLeft.addEventListener("click",function(){
    checkAnswer("left");
});


function checkAnswer(answer){
    if(!canClick){
        return
    }
    canClick = false;

        if(companies[currentCompany].answer === answer){
            audioCorrectAnswer.play();
            rightAnswer++;
            series++;
            document.getElementById("correctAnswer").textContent = rightAnswer;
            document.getElementById("correctAnswer").classList.add("scoreAnim");
            logoContainer.classList.add("correctAnswer");
            logoContainer.classList.add("scaleAnswer");
            textStatusAnswer.textContent = "✓";

            setTimeout(function(){
                document.getElementById("correctAnswer").classList.remove("scoreAnim");
            },400);
        }
        else{
            audioWrongAnswer.play();
            wrongAnswer++;
            series = 0;
            document.getElementById("wrongAnswer").textContent = wrongAnswer;
            logoContainer.classList.add("wrongAnswer");
            logoContainer.classList.add("shakeAnim");
            setTimeout(function()
            {logoContainer.classList.remove("shakeAnim");},400);
            textStatusAnswer.textContent = "×";
        }
    document.getElementById("seriesText").textContent = series;
    if(series > bestSeries){
        bestSeries = series;
        document.getElementById("bestSeriesText").textContent = bestSeries;
    }
    setTimeout(function(){
        logoContainer.classList.remove("correctAnswer");
        logoContainer.classList.remove("wrongAnswer");
        logoContainer.classList.remove("scaleAnswer");
        textStatusAnswer.textContent = "";
        nextCompany();
    },700);
}

function nextCompany(){

    
    currentCompany++;
    if(numberCompany < 100){
        numberCompany++;
    }
    progress += 1;

    logoContainer.classList.add("hideCard");

    setTimeout(function(){
        
        if(currentCompany < companies.length){
            
            companyLogo.src = companies[currentCompany].logo;
            companyName.textContent = companies[currentCompany].name;
        }
        else{
            audioFinishGame.play();
            companyLogo.src = "";
            companyLogo.style.backgroundColor = "white";
            companyName.textContent = "игра окончена!";
            buttonRemained.remove();
            buttonLeft.remove();
            buttonReplay.style.display = "inline-block";

            const link = document.createElement("a");
            const newDiv2 = document.createElement("div");
            newDiv2.classList.add("linkBoosty");
            link.href = "https://boosty.to/amochannel/donate";
            link.textContent = "boosty";
            link.target = "_blank";
            newDiv2.append("если вам понравился этот проект то можете поддержать меня на ")
            newDiv2.appendChild(link);
            logoContainer.appendChild(newDiv2);
        }

        logoContainer.classList.remove("hideCard");

        logoContainer.classList.add("showCard");
    
        setTimeout(function() {logoContainer.classList.remove("showCard");},250);
        setTimeout(function(){canClick = true;},500);
    
        companyNumber.textContent = "Компания " + numberCompany + "/100"
    
        if(progress <= 100){
            progressPercents.textContent = progress + "%";
            fillProgress.style.width = progress + "%";
        }
    },250);
}

function shuffleCompanies(){
    for(let i = companies.length - 1; i > 0 ; i--){
        let j = Math.floor(Math.random() * (i + 1));

        [companies[i],companies[j]] = [companies[j],companies[i]]
    }
}

buttonReplay.addEventListener("click",function(){
    location.reload();
})