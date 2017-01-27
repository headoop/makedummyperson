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

// some global vars
var now = new Date();
//var MILLISECONDS365DAYS = (1000 * 60 * 60 * 24 * 365);


function getRadioValue(radioName) {
    var radios = document.getElementsByName(radioName);
    var radioValue;
    for (var i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            radioValue = radios[i].value;
            // console.log("radioValue = " + radioName + ": " + radioValue);
            return radioValue;
        }
    }
}      

// called from button id getfirstname
function getFirstName() {
    var gender = getRadioValue('gender');
    var firstnames;
    // vars malefirstnames and femalefirstnames are defined
    // in file malefirstnames.js and femalefirstnames.js
    if (gender == 'm') {
        firstnames = malefirstnames;
        console.log("firstname: " + firstnames);
    } else {
        firstnames = femalefirstnames;
        console.log("firstname: " + firstnames);
    }
    var r = Math.floor(Math.random() * 1000);
    // console.log(r);
    console.log(firstnames[r]);
    document.getElementById("firstname").value = firstnames[r];
}

// called from button id getsurname
function getSurname() {
    var r = Math.floor(Math.random() * 1000);
    //console.log(r);
    //console.log(surnames[r]);
    // surnames is defined in file surnames.js
    document.getElementById("surname").value = surnames[r];
}

function ageYearsToday(day, month, year) {
    var today = now;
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
    // console.log(ageYears);
    return ageYears;
}

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}

function getMinMaxYears() {
    var minborder;
    var maxborder;
    var selection = getRadioValue('agerank');

    switch (selection) {
        case '3':
            minborder = 3;
            maxborder = 13;
            break;
        case '13':
            minborder = 13;
            maxborder = 17;
            break;
        case '20':
            minborder = 20;
            maxborder = 40;
    }
    return [minborder, maxborder];
}

function trimDate(date) {
    var day = date.getDate();
    if (day < 10) {
        day = "0" + day;
    }
    var month = (1 + date.getMonth());
    if (month < 10) {
        month = "0" + month;
    }
    // var year = date.getFullYear();
    //console.log(dateofbirth);
    return [day, month];
}

// called from button id dateofbirth
function makeDateOfBirth() {

    var minmaxyears = getMinMaxYears();
    var minyears = minmaxyears[0];
    var maxyears = minmaxyears[1];
    // console.log(minyears);

    // var nowMS = now.getTime();
    var dateMin = new Date(now);
    var dateMax = new Date(now);

    var dateMinYears = new Date(dateMin.setYear(dateMin.getFullYear() - minyears)).getTime();
    var dateMaxYears = new Date(dateMax.setYear(dateMax.getFullYear() - maxyears)).getTime();

    var newDateMS = getRandomInt(dateMinYears, dateMaxYears);
    var newDate = new Date(newDateMS);

    var trimmedDate = trimDate(newDate);
    var trimmedDay = trimmedDate[0];
    var trimmedMonth = trimmedDate[1];
    var trimmedYear = newDate.getFullYear();
    var dateofbirth = (trimmedDay + "." + trimmedMonth + "." + trimmedYear);
    // console.log("newDateMS: " + newDateMS);
    // console.log("newDate: " + newDate);
    // console.log(dateofbirth);
    document.getElementById('dateofbirth').value = dateofbirth;

    var age = ageYearsToday(trimmedDay, trimmedMonth - 1, trimmedYear);
    document.getElementById('age').value = age;
}

// called from button id copy
function copy_to_clipboard(id) {
    document.getElementById(id).select();
    document.execCommand('copy');
}

// called from button id saveperson
function savePerson() {
    // console.log("safe button pressed");
    var gender = getRadioValue('gender');
    if (gender == "m") {
        gender = '♂';
    } else if (gender == "f") {
        gender = '♀';
    }
    // console.log("gender: " + gender);
    var firstname = document.getElementById("firstname").value;
    // console.log("firstname: " + firstname);
    var surname = document.getElementById("surname").value;
    // console.log("surname: " + surname);
    var dateofbirth = document.getElementById('dateofbirth').value;
    // console.log("dateofbirth: " + dateofbirth);
    var concat = (gender + ' ' + firstname + ' ' + surname + ' ' + dateofbirth);
    // console.log("concat: " + concat);
    var id = new Date().getTime();
    // console.log(id);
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
    // console.log('delete: ' + key);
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

function init() {
    if (localStorage.length !== 0) {
        for (var i = 0; i < localStorage.length; i++){
            var key = localStorage.key(i);
            writePersonHtml(key);
            // console.log(key, localStorage[key]);
        }
    }
}

window.onload = init;
