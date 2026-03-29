// Instructions

// You are working as a software engineer for a secret agency that needs a way to
// encrypt and decrypt messages. The agency communicates using character
// arrays instead of plain text to ensure the messages are secure.


// Tasks


// Task 1: Decode the Following Reversed Messages
// Use .split(''), reverse.(‘’) and .join('') to convert messages between strings and
// arrays dynamically. Then log the messages.
// 1. Message 1: " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks
// gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam
// gnidoC"
// 2. Message 2: "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw
// gnitirw edoc tuB"
// 3. Message 3: "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI
// .lanoisseforp a ekil leef ot evah t'nod uoY"
// 4. Message 4: ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom
// tcefrep eht rof tiaw t'noD .yadot trats tsuJ"


// Task 2: Write your own reverse messages
// 1. First, write your own short messages of inspiration (without reversing them).
// 2. Then, use .split(''), reverse.(‘’) and .join('') to convert messages between
// strings and arrays dynamically so that you have a reverse output.
// 3. Then log the messages.


// MY CODE

console.log(`Task 1: `);

let message1 = " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
let message1Revealed = message1.split('').reverse().join('');

console.log(message1Revealed); // that was reassuring, thanks LaunchCode

let message2 = "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
let message2Revealed = message2.split('').reverse().join('');

console.log(message2Revealed); // that message was nice, too. thanks :) 

let message3 = "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY";
let message3Revealed = message3.split('').reverse().join('');

console.log(message3Revealed); // you all should look into motivational speaking. so kind

let message4 = ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ";
let message4Revealed = message4.split('').reverse().join('');

console.log(message4Revealed); // guys stop. and now FLeetwood Mac is playing in the coffeeshop that i am working at. What a great day.



console.log(`Task 2: `);

let revealedMessage = "Everyone starts as a beginner, don't compare you first day with someone else's 1,000th day. You're doing great, just keep going.";
let secretMessage = revealedMessage.split('').reverse().join('');

console.log(secretMessage);
