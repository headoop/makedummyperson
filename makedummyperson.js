/*
 * project: makedummyperson
 *
 * file: makedummyperson.js
 *
 * (c) 2017 Christian Schult <cschult@devmem.de>
 *
 */

/*
 * TODO:
 * - add bootstrap alert with close symbol to testStorage()
 * - rewrite: object oriented
 * - select birthday is tomorrow (18th, 21st)
 * - disable button 'kopieren' if input is empty
 * - disable button 'alle löschen' if list of persons is empty
 */


'use strict';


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
    // vars malefirstnames and femalefirstnames are defined
    // in files malefirstnames.js and femalefirstnames.js
    if (gender == 'm') {
        firstnames = malefirstnames;
    } else {
        firstnames = femalefirstnames;
    }
    let r = Math.floor(Math.random() * 1000);
    // console.log(r);
    // console.log(firstnames[r]);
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


// called from makeDateOfBirth()
function ageYearsToday(today, newDate) {
    
    // console.log('today: ' + today);
    let todayDay = today.getDate();
    let todayMonth = today.getMonth();
    let todayYear = today.getFullYear();
    let newDay = newDate.getDate();
    let newMonth = newDate.getMonth();
    let newYear = newDate.getFullYear();

    let ageYears = todayYear - newYear;

    if (newMonth > todayMonth) {
        ageYears = ageYears - 1;
    }
    else if (newMonth == todayMonth) {
        if (todayDay < newDay) {
            ageYears = ageYears - 1;
        }
    }
    // console.log(ageYears);
    return ageYears;
}


// called from makeDateOfBirth()
function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1) + min);
}


// called from makeDateOfBirth()
function getMinMaxYears() {
    let minborder;
    let maxborder;
    let selection = getRadioValue('agerank');

    switch (selection) {
        case '0':
            minborder = 0;
            maxborder = 5;
            break;
        case '6':
            minborder = 6;
            maxborder = 15;
            break;
        case '16':
            minborder = 16;
            maxborder = 17;
            break;
        case '18':
            minborder = 18;
            maxborder = 20;
            break;
        case '21':
            minborder = 21;
            maxborder = 40;
    }
    return [minborder, maxborder];
}


// called from makedummyperson.html
function makeDateOfBirth() {

    let minmaxyears = getMinMaxYears();
    let minyears = minmaxyears[0];
    let maxyears = minmaxyears[1];
    // console.log(minyears);

    let today = new Date();
    let dateMin = new Date(today.valueOf());
    let dateMax = new Date(today.valueOf());

    let dateMinYears = new Date(dateMin.setYear(dateMin.getFullYear() - minyears)).valueOf();
    let dateMaxYears = new Date(dateMax.setYear(dateMax.getFullYear() - maxyears)).valueOf();

    let dateOfBirthMilliseconds = getRandomInt(dateMinYears, dateMaxYears);
    let dateOfBirth = new Date(dateOfBirthMilliseconds);

    let options = { year: 'numeric', month: '2-digit', day: '2-digit' };
    let newDateString = dateOfBirth.toLocaleDateString('de-DE', options);
    // console.log(dateOfBirth.toLocaleDateString('de-DE', options));
    document.getElementById('dateofbirth').value = newDateString;
    let age = ageYearsToday(today, dateOfBirth);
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
    // console.log(id);
    let id = createId();
    // console.log('id: ' + id);
    // console.log('typeof id: ' + typeof(id));
    localStorage.setItem(id, concat);
    writePersonHtml(id);
}


// called from savePerson()
// additionally to milliseconds since 1970 we also 
// add a random floating point number between 0 - 1
// with up to 20 digits after decimal point (decimal32?)
function createId() {
    let t = new Date().valueOf().toString();
    let r = Math.random();
    let id = t + r;
    // console.log('typeof id: ' + typeof(id));
    return id;  // string
}


// called from savePerson()
function writePersonHtml(id) {
    let persons = document.getElementById('persons');
    let p = document.createElement('p');
    p.setAttribute('id', id);
    // console.log('typeof id: ' + typeof(id));
    let button = document.createElement('button');
    let button_text = document.createTextNode('löschen');
    // button.setAttribute('id', id);
    button.setAttribute('type', 'button');
    button.setAttribute('class', 'btn btn-danger btn-xs');
    // id is of type 'string' so it has to be quoted, else deletePerson is
    // called with a number and Javascript will only use last 4 digits after
    // decimal point
    button.setAttribute('onclick', 'deletePerson(' + '\'' + id + '\'' + ')');
    button.appendChild(button_text);
    let textnode = document.createTextNode(localStorage.getItem(id) + ' ');
    persons.appendChild(p);
    p.appendChild(textnode);
    p.appendChild(button);
}


// called from makedummyperson.html
function deletePerson(key) {
    // console.log('delete: ' + key);
    localStorage.removeItem(key);
    document.getElementById(key).outerHTML='';
}


// called from deletePersons()
function clearLocalstorage() {
    localStorage.clear();
}


// called from deletePersons()
function removePersonsHtml() {
    document.getElementById('persons').outerHTML='';
    let p = document.createElement('p');
    p.setAttribute('id', 'persons');
    document.getElementById('localstorage').appendChild(p);
}


// called from makedummyperson.html
function deletePersons() {
    clearLocalstorage();
    removePersonsHtml();
}


// called from init()
function testStorage() {

    let x = new Date().valueOf();
    // console.log('x: ' + x);

    let d = document.createElement('div');
    d.setAttribute('class', 'error');
    let m = document.createTextNode('lokales Speichern (localStorage) nicht verfügbar!');
    let p1 = document.createElement('p');
    let p2 = document.createElement('p');
    let h = document.createTextNode('Im Internet Explorer unter "Extras" -> "Internet Optionen" -> "Erweitert" -> "Sicherheit" -> check "Enable DOM-Storage"');
    d.appendChild(m);
    d.appendChild(p1);
    d.appendChild(h);
    d.appendChild(p2);

    try {
        localStorage.setItem(x, x);
        // console.log('x: ' + x);
        let r = localStorage.removeItem(x);
        // console.log('r: ' + r);
        //return r;
        addEveLiStorageButtons();
        // console.log('addEveLiStorageButtons');
        loadStorage();
        // console.log('loadStorage');
    } catch (exception) {
        // let etext = document.getElementById('localstorageexception');
        let etext = document.getElementById('persons');
        etext.appendChild(d);
        let deletepersons = document.getElementById('deletepersons');
        deletepersons.setAttribute('disabled', 'disabled');
        let saveperson = document.getElementById('saveperson');
        saveperson.setAttribute('disabled',  'disabled');
    } 
}


// called from testStorage
function addEveLiStorageButtons() {
    let deletepersons = document.getElementById('deletepersons');
    deletepersons.removeAttribute('disabled');
    deletepersons.addEventListener('click', deletePersons);
    let saveperson = document.getElementById('saveperson');
    saveperson.removeAttribute('disabled');
    saveperson.addEventListener('click', savePerson);
}


// called from testStorage()
function loadStorage() {
    if (localStorage.length !== 0) {
        for (let i = 0; i < localStorage.length; i++){
            let key = localStorage.key(i);
            writePersonHtml(key);
            // console.log(key, localStorage[key]);
        }
    }
}


// called when DOM is loaded
function init() {
    testStorage();
}


document.addEventListener('DOMContentLoaded', init);
