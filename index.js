const fs = require('fs');
const Blather = require('blather');
const b = Blather({ depth: 1 });

function generateMarkov() {
    let total = 0;
    while (total < 20) {
        s = b.generateFragment()
        if (s.length > 35 && s.length <= 60) {
            console.log(s)
            total += 1;
        }
    }
}

function processText(text) {
    const lines = text.split('\n');
    for (let i = 0; i < lines.length; i++) {
        if (lines[i] && lines[i] != "\n" && lines[i] != "") {
            b.addFragment(lines[i]);
        }
    }
}

fs.readFile('items.txt', (error, data) => {
    if (error) {
        console.error(error);
        return;
    }
    processText(data.toString());
    generateMarkov();
})
