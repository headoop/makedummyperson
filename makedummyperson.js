/**
 * project: makedummyperson
 *
 * file: makedummyperson.js
 *
 * (c) 2017 Christian Schult <cschult@devmem.de>
 *
 */

/*
 * TODO:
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
    var prenames;
    // vars maleprenames and femaleprenames are defined
    // in file maleprenames.js and femaleprenames.js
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
    // surnames is defined in file surnames.js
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
    var MILLISECONDS365DAYS = (1000 * 60 * 60 * 24 * 365);
    var type = getRadioValue('agerank');
    var min;
    var range;
    if (type == '3') {
        min = (MILLISECONDS365DAYS * 3);
        range = (MILLISECONDS365DAYS * 10);
    } else if (type == '13') {
        min = (MILLISECONDS365DAYS * 13);
        range = (MILLISECONDS365DAYS * 4);
    } else if (type == '20') {
        min = (MILLISECONDS365DAYS * 20);
        range = (MILLISECONDS365DAYS * 20);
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

// function testLocalstorage() {
//     if (typeof(Storage) !== "undefined") {
//         // Code for localStorage/sessionStorage.
//         console.log("Local Storage!");
//     } else {
//         // Sorry! No Web Storage support..
//         console.log("No Web Storage support...");
//     }
// }

function savePerson() {
    // console.log("safe button pressed");
    var gender = getRadioValue('gender');
    if (gender == "m") {
        gender = '♂';
    } else if (gender == "f") {
        gender = '♀';
    }
    console.log("gender: " + gender);
    var prename = document.getElementById("prename").value;
    // console.log("prename: " + prename);
    var surname = document.getElementById("surname").value;
    // console.log("surname: " + surname);
    var birthday = document.getElementById('birthday').value;
    // console.log("birthday: " + birthday);
    var concat = (gender + ' ' + prename + ' ' + surname + ' ' + birthday);
    // console.log("concat: " + concat);
    var id = new Date().getTime();
    console.log(id);
    localStorage.setItem(id, concat);
    writePersonHtml(id);
}

function writePersonHtml(id) {
    var persons = document.getElementById('persons');
    var new_p = document.createElement('p');
    new_p.setAttribute('id', id);
    var button = document.createElement('button');
    var button_text = document.createTextNode('löschen');
    // button.setAttribute('id', id);
    button.setAttribute('type', 'button');
    button.setAttribute('class', 'btn btn-danger btn-xs');
    button.setAttribute('onclick', 'deletePerson(' + id + ')');
    button.appendChild(button_text);
    var newText = document.createTextNode(localStorage.getItem(id) + ' ');
    persons.appendChild(new_p);
    new_p.appendChild(newText);
    new_p.appendChild(button);
}

function deletePerson(key) {
    console.log('delete: ' + key);
    localStorage.removeItem(key);
    document.getElementById(key).outerHTML='';
}

function clearLocalstorage() {
    localStorage.clear();
}

function removePersonsHtml() {
    document.getElementById('persons').outerHTML='';
    var new_persons = document.createElement('p');
    new_persons.setAttribute('id', 'persons');
    document.getElementById('localstorage').appendChild(new_persons);
}

function deletePersons() {
    clearLocalstorage();
    removePersonsHtml();
}

window.onload = init;
function init() {
    if (localStorage.length !== 0) {
        // for (var key in localStorage) {
        for (var i = 0; i < localStorage.length; i++){
            var key = localStorage.key(i);
            writePersonHtml(key);
            console.log(key, localStorage[key]);
        }
    }
}
