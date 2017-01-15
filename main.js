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

function getRadioValue(radioName) {
    var radios = document.getElementsByName(radioName);
    var radioValue;
    for (var i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            radioValue = radios[i].value;
            //console.log("radioValue = " + radioName + ": " + radioValue);
            return radioValue;
        }
    }
}      

function getPrename() {
    var gender = getRadioValue('gender');
    if (gender == 'm') {
        prenames = maleprenames;
    } else {
        prenames = femaleprenames;
    }
    var r = Math.floor(Math.random() * 1000);
    //console.log(r);
    //console.log(femaleprenames[r]);
    document.getElementById("prename").value = prenames[r];
}

function getSurname() {
    var r = Math.floor(Math.random() * 1000);
    //console.log(r);
    //console.log(surnames[r]);
    document.getElementById("surname").value = surnames[r];
}

function ageYearsToday(day, month, year) {
    var today = new Date();
    var todayDay = today.getDate();
    var todayMonth = today.getMonth();
    var todayYear = today.getFullYear();

    var ageYears = todayYear - year;

    if (month > todayMonth) {
        ageYears = ageYears - 1;
    }
    else if (month == todayMonth) {
        if (todayDay < day) {
            ageYears = ageYears - 1;
        }
    }
    //console.log(ageYears);
    return ageYears;
}

function makeBirthdayDate() {
    const MILLISECONDS365DAYS = (1000 * 60 * 60 * 24 * 365);
    var type = getRadioValue('agerank');
    if (type == '3') {
        var min = (MILLISECONDS365DAYS * 3);
        var range = (MILLISECONDS365DAYS * 10);
    } else if (type == '13') {
        var min = (MILLISECONDS365DAYS * 13);
        var range = (MILLISECONDS365DAYS * 4);
    } else if (type == '20') {
        var min = (MILLISECONDS365DAYS * 20);
        var range = (MILLISECONDS365DAYS * 20);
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
    var age = ageYearsToday(day, month - 1, year);
    document.getElementById('age').value = age;
}

function copy_to_clipboard(id) {
    document.getElementById(id).select();
    document.execCommand('copy');
}
