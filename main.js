var wordlefirst=["Hejka","Siema","Cześć","Witaj","Hej","Dzień dobry","Uszanowanie","Elo","Priviet","Guten Morgen","Ahoj"];
var wordlesecond=["Przybyszu","Towarzyszu","Kolego","Koleżko","Kumplu","Przyjacielu","Nieznajomy","Mordeczko","Kochaniutki"];
var wordlethird=["Co tam","Co słychać","Co u ciebie","Co robisz","Jak leci","Jak zdrówko","Wszystko oki","Jak żyjesz"];
var firstWord=Math.floor(Math.random()*wordlefirst.length);
var secondWord=Math.floor(Math.random()*wordlesecond.length);
var thirdWord=Math.floor(Math.random()*wordlethird.length);
console.log(wordlefirst[firstWord]+", "+wordlesecond[secondWord]+"\n"+wordlethird[thirdWord]+"?");

