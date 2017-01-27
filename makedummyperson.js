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

// /*jshint strict:false */
'use strict';

// some global vars
let now = new Date();


function getRadioValue(radioName) {
    let radios = document.getElementsByName(radioName);
    for (let i = 0; i < radios.length; i++) {
        if (radios[i].checked) {
            let radioValue = radios[i].value;
            // console.log('radioValue = ' + radioName + ': ' + radioValue);
            return radioValue;
        }
    }
}      

// called from button id getfirstname
function getFirstName() {
    let gender = getRadioValue('gender');
    let firstnames;
    // lets malefirstnames and femalefirstnames are defined
    // in file malefirstnames.js and femalefirstnames.js
    if (gender == 'm') {
        firstnames = malefirstnames;
        console.log('firstname: ' + firstnames);
    } else {
        firstnames = femalefirstnames;
        console.log('firstname: ' + firstnames);
    }
    let r = Math.floor(Math.random() * 1000);
    // console.log(r);
    console.log(firstnames[r]);
    document.getElementById('firstname').value = firstnames[r];
}

// called from button id getlastname
function getLastName() {
    let r = Math.floor(Math.random() * 1000);
    //console.log(r);
    //console.log(lastnames[r]);
    // lastnames is defined in file lastnames.js
    document.getElementById('lastname').value = lastnames[r];
}

function ageYearsToday(day, month, year) {
    let today = now;
    let todayDay = today.getDate();
    let todayMonth = today.getMonth();
    let todayYear = today.getFullYear();

    let ageYears = todayYear - year;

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
    let minborder;
    let maxborder;
    let selection = getRadioValue('agerank');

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
    let day = date.getDate();
    if (day < 10) {
        day = '0' + day;
    }
    let month = (1 + date.getMonth());
    if (month < 10) {
        month = '0' + month;
    }
    // let year = date.getFullYear();
    //console.log(dateofbirth);
    return [day, month];
}

// called from button id dateofbirth
function makeDateOfBirth() {

    let minmaxyears = getMinMaxYears();
    let minyears = minmaxyears[0];
    let maxyears = minmaxyears[1];
    // console.log(minyears);

    // let nowMS = now.getTime();
    let dateMin = new Date(now);
    let dateMax = new Date(now);

    let dateMinYears = new Date(dateMin.setYear(dateMin.getFullYear() - minyears)).getTime();
    let dateMaxYears = new Date(dateMax.setYear(dateMax.getFullYear() - maxyears)).getTime();

    let newDateMS = getRandomInt(dateMinYears, dateMaxYears);
    let newDate = new Date(newDateMS);

    let trimmedDate = trimDate(newDate);
    let trimmedDay = trimmedDate[0];
    let trimmedMonth = trimmedDate[1];
    let trimmedYear = newDate.getFullYear();
    let dateofbirth = (trimmedDay + '.' + trimmedMonth + '.' + trimmedYear);
    // console.log('newDateMS: ' + newDateMS);
    // console.log('newDate: ' + newDate);
    // console.log(dateofbirth);
    document.getElementById('dateofbirth').value = dateofbirth;

    let age = ageYearsToday(trimmedDay, trimmedMonth - 1, trimmedYear);
    document.getElementById('age').value = age;
}

// called from button id copy
function copyToClipboard(id) {
    document.getElementById(id).select();
    document.execCommand('copy');
}

// called from button id saveperson
function savePerson() {
    // console.log('safe button pressed');
    let gender = getRadioValue('gender');
    if (gender == 'm') {
        gender = '♂';
    } else if (gender == 'f') {
        gender = '♀';
    }
    // console.log('gender: ' + gender);
    let firstname = document.getElementById('firstname').value;
    // console.log('firstname: ' + firstname);
    let lastname = document.getElementById('lastname').value;
    // console.log('lastname: ' + lastname);
    let dateofbirth = document.getElementById('dateofbirth').value;
    // console.log('dateofbirth: ' + dateofbirth);
    let concat = (gender + ' ' + firstname + ' ' + lastname + ' ' + dateofbirth);
    // console.log('concat: ' + concat);
    let id = new Date().getTime();
    // console.log(id);
    localStorage.setItem(id, concat);
    writePersonHtml(id);
}

function writePersonHtml(id) {
    let persons = document.getElementById('persons');
    let p = document.createElement('p');
    p.setAttribute('id', id);
    let button = document.createElement('button');
    let button_text = document.createTextNode('löschen');
    // button.setAttribute('id', id);
    button.setAttribute('type', 'button');
    button.setAttribute('class', 'btn btn-danger btn-xs');
    button.setAttribute('onclick', 'deletePerson(' + id + ')');
    button.appendChild(button_text);
    let textnode = document.createTextNode(localStorage.getItem(id) + ' ');
    persons.appendChild(p);
    p.appendChild(textnode);
    p.appendChild(button);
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
    let p = document.createElement('p');
    p.setAttribute('id', 'persons');
    document.getElementById('localstorage').appendChild(p);
}

function deletePersons() {
    clearLocalstorage();
    removePersonsHtml();
}

function init() {
    if (localStorage.length !== 0) {
        for (let i = 0; i < localStorage.length; i++){
            let key = localStorage.key(i);
            writePersonHtml(key);
            // console.log(key, localStorage[key]);
        }
    }
}

window.onload = init;
