'use strict';


function checkPalindrom(word){
    word = word.toLowerCase().replace(/[^a-zа-я]/gi, '');

    for (let i = 0; i < word.length / 2; i++) {
        if (word[i] !== word[word.length - 1 - i]){
            return false;
        }
    }
    return true;
}

function checkAnagram(sentence1, sentenсe2){
    sentence1 = sentence1.toLowerCase().replace(/ /g, '');
    sentenсe2 = sentenсe2.toLowerCase().replace(/ /g, '');

    if (sentence1.length !== sentenсe2.length) {
        return false;
    }

    let letters = {};

    for (let i = 0; i < sentence1.length; i++) {
        let char = sentence1[i];

        if (letters[char]) {
            letters[char]++;
        } else {
            letters[char] = 1;
        }
    }

    for (let i = 0; i < sentenсe2.length; i++) {
        let char = sentenсe2[i];

        if (!letters[char]) {
            return false;
        }

        letters[char]--;
    }

    return true;
}

console.log(checkPalindrom('Pop'));
console.log(checkAnagram('казан', 'наказ'));