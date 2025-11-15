let h1 = document.querySelector("h1");
let fullName = document.querySelector("#fullName");
let trophies = document.querySelector("#trophies");
let captain = document.querySelector("#captain");
let button = document.querySelector("button");




const teams = [

    {
        team: "CSK",
        primary: "yellow",
        secondry: "blue",                             //0
        fullName: "Chennai Super Kings",
        trophies: 5,
        captain: "MSD"
    }
    ,
    {
        team: "RCB",
        primary: "red",
        secondry: "navy",
        fullName: "Royal Chalengers Banglore",   //1
        trophies: 1,
        captain: "Rajat Patidar"
    },
    {
        team: "KKR",
        primary: "Purple",
        secondry: "Gold",
        fullName: "Kolkata Knight Riders", //2
        trophies: 3,
        captain: "Ajinkya Rahane"
    },
    {
        team: "LSG",
        primary: "lightblue",
        secondry: "Orange",
        fullName: "Lucknow Super Giants ",  //3
        trophies: 0,
        captain: "Rishabh Pant"
    },
    {
        team: "GT",
        primary: "darkblue",
        secondry: "gold",
        fullName: "Gujarat Titans",  //4
        trophies: 1,
        captain: "Subhman Gill"
    },
    {
        team: "MI",
        primary: "Blue",
        secondry: "gold",
        fullName: "Mumbai Indians",  //5
        trophies: 5,
        captain: "Hardik Pandya"
    },
    {
        team: "PBKS",
        primary: "orange",
        secondry: "red",
        fullName: "Punjab Kings", //6
        trophies: 0,
        captain: "Shreyash Iyer"
    },
    {
        team: "SRH",
        primary: "orange",
        secondry: "black",
        fullName: "Sunrisers Hydrabad",    //7
        trophies: 1,
        captain: "Pat Cummins"
    },
    {
        team: "DC",
        primary: "blue",
        secondry: "red",
        fullName: "Delhi Capitals",  //8
        trophies: 0,
        captain: "Axar Patel"
    },
    {
        team: "RR",
        primary: "pink",
        secondry: "blue",
        fullName: "Rajsthan Royals",   //9
        trophies: 1,
        captain: "sanju Samson"
    }

]

console.log(teams.length);






button.addEventListener("click" , function(){
    let index = Math.floor(Math.random()*teams.length);
   console.log(teams[index]);
   h1.textContent = `${teams[index].team}`;
   fullName.textContent = `${teams[index].fullName}`;
   captain.textContent = `${teams[index].captain}`;
   trophies.textContent = `${teams[index].trophies}`;
   h1.style.backgroundColor = `${teams[index].primary}`;
   document.querySelector("main").style.backgroundColor =  `${teams[index].secondry}`;
})