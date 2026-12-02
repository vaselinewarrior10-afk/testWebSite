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
    {name: "Danone", logo: "./iconsCompanies/danone.jpg", answer: "left"},
    {name: "Carlsberg", logo: "./iconsCompanies/carlberg.jpg", answer: "left"},
    {name: "PepsiCo", logo: "./iconsCompanies/pepsiCo.jpg",answer: "remained"},
    {name: "Mcdonald's", logo: "./iconsCompanies/msDonalds.jpg" , answer: "left"},
    {name: "Hochland", logo: "./iconsCompanies/hochland.jpg" ,answer: "remained"},
    {name: "PhilipMoris", logo: "./iconsCompanies/philipMoris.jpg",answer: "remained"},
    {name: "Obi", logo: "./iconsCompanies/obi.jpg" , answer: "left"},
    {name: "LG", logo: "./iconsCompanies/lG.jpg",answer: "remained"},
    {name: "Mars", logo: "./iconsCompanies/mars.jpg",answer: "remained"},
    {name: "International Paper", logo: "./iconsCompanies/internationalPaper.jpg" , answer: "left"},
]

let currentCompany = 0;
let numberCompany = 1
let progress = 10;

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
    if(numberCompany < 10){
        numberCompany++;
    }
    progress += 10;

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