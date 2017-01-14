/**
 * project: maketestperson
 *
 * file: main.js
 *
 * (c) 2017 Christian Schult <cschult@devmem.de>
 *
 */

/*
 * TODO
 * - # radio buttons for age bands # done
 * - # show age today next to birthday # done
 * - integrate alter.html
 * - grid layout with bootstrap
 *
 */

function getGender() {
    var genders = document.getElementsByName('gender');
    var gender_value;
    for (var i = 0; i < genders.length; i++) {
        if (genders[i].checked) {
            gender_value = genders[i].value;
            console.log("gender_value = " + gender_value);
            return gender_value;
        }
    }
}

function getAgerank() {
    var agerank = document.getElementsByName('agerank');
    var agerank_value;
    for (var i = 0; i < agerank.length; i++) {
        if (agerank[i].checked) {
            agerank_value = agerank[i].value;
            //console.log("agerank_value = " + agerank_value);
            return agerank_value;
        }         
    }
}
        

function getPrename() {
    var gender = getGender();
    if (gender == 'm') {
        namesarray = maleprenames;
    } else {
        namesarray = femaleprenames;
    }
    var r = Math.floor(Math.random() * 250);
    //console.log(r);
    //console.log(femaleprenames[r]);
    document.getElementById("prename").value = namesarray[r];
}

//function getMalePrename() {
//   var r = Math.floor(Math.random() * 250);
//   //console.log(r);
   //console.log(maleprenames[r]);
//   document.getElementById("maleprename").value = maleprenames[r];
//}

function getSurname() {
    var r = Math.floor(Math.random() * 1000);
    //console.log(r);
    //console.log(surnames[r]);
    document.getElementById("surname").value = surnames[r];
}

function getAge(day, month, year) {
    var today = new Date();
    var tday = today.getDate();
    var tmonth = today.getMonth();
    var tyear = today.getFullYear();

    var lifetime = tyear - year;

    if (month > tmonth) {
        lifetime = lifetime - 1;
    }
    else if (month == tmonth) {
        if (tday < day) {
            lifetime = lifetime - 1;
        }
    }
    console.log(lifetime);
    return lifetime;
}

function getBirthday() {
    var type = getAgerank();
    if (type == '3') {
        var min = (1000 * 60 * 60 * 24 * 365 * 3);
        var range = (1000 * 60 * 60 * 24 * 365 * 10);
    } else if (type == '13') {
        var min = (1000 * 60 * 60 * 24 * 365 * 13);
        var range = (1000 * 60 * 60 * 24 * 365 * 4);
    } else if (type == '20') {
        var min = (1000 * 60 * 60 * 24 * 365 * 20);
        var range = (1000 * 60 * 60 * 24 * 365 * 20);
    }
    var r = Math.floor(Math.random() * range);
    var now = new Date();
    // today - lowest possible age - random age from range
    var ms = (now - min - r);
    var date = new Date(ms);
    var day = date.getDate();
    if (day < 10) {
        day = "0" + day;
    }
    var month = (1 + date.getMonth());
    if (month < 10) {
        month = "0" + month;
    }
    var year = date.getFullYear();
    var birthday = (day + "." + month + "." + year);
    //console.log(birthday);
    document.getElementById('birthday').value = birthday;
    var age = getAge(day, month - 1, year);
    document.getElementById('age').value = age;
}

function copy_to_clipboard(id) {
    document.getElementById(id).select();
    document.execCommand('copy');
}
