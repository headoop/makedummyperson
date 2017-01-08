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
    var min = (1000 * 60 * 60 * 24 * 365 * 20)
    var r = Math.floor(Math.random() * min);
    var now = new Date();
    // heute - 20 Jahre - Zufallsjahre(1-20)
    var ms = (now - min - r);
    var date = new Date(ms);
    var day = date.getDate();
    if (day < 10) {
        day = "0" + day;
    }
    var month = (1 + date.getMonth());
    //console.log(typeof month);
    if (month < 10) {
        month = "0" + month;
    }
    var year = date.getFullYear();
    var birthday = (day + "." + month + "." + year);
    console.log(birthday);
    document.getElementById("date").innerHTML = birthday;
}
