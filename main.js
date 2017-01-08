function getFemalePrename() {
    var r = Math.floor(Math.random() * 250);
    //console.log(r);
	//console.log(femaleprenames[r]);
    document.getElementById("femprename").innerHTML = femaleprenames[r];
}

function getMalePrename() {
    var r = Math.floor(Math.random() * 250);
    //console.log(r);
	//console.log(maleprenames[r]);
    document.getElementById("maleprename").innerHTML = maleprenames[r];
}

function getSurname() {
    var r = Math.floor(Math.random() * 1000);
    //console.log(r);
	//console.log(surnames[r]);
    document.getElementById("surname").innerHTML = surnames[r];
}


function getBirthday() {
    var d = (1000 * 60 * 60 * 24 * 365 * 20)
    //console.log("20 Jahre: " + d);
    var now = new Date();
    //var a = new Date(1970, 0, 1, 0, 0, 0, 0);
    //var b = new Date(1990, 0, 1, 0, 0, 0, 0);
    //var deltatwentyyears = (b - a);
    //console.log(deltatwentyyears)
    // heute - 20 Jahre + Zufallsjahre zwischen 1 und 20
    var ms = Date.parse(now);
    //console.log(ms);
    var randdate = Math.floor(Math.random() * d);
    var addtime = new Date(randdate);
    // heute - 20 Jahre - Zufallsjahre(1-20)
    var birthdaystring = (now - d - addtime);
    var birthday = new Date(birthdaystring);
    var day = birthday.getDate();
    var month = (1 + birthday.getMonth());
    var year = birthday.getFullYear();
    var bday = (day + "." + month + "." + year);
    console.log(bday);
    document.getElementById("date").innerHTML = bday;
}
