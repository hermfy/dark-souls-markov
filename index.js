const b = Blather({ depth: 1 });

function generateMarkov() {
    let total = 0;
    let output = document.getElementById("output");
    while (total < 20) {
        s = b.generateFragment()
        if (s.length > 35 && s.length <= 60) {
            output.appendChild(document.createElement("p")).innerText = s;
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

Promise.all([
    fetch('items.txt').then(response => response.text()),
    fetch('dialogue.txt').then(response => response.text()),
]).then(([itemsData, dialogueData]) => {
    processText(itemsData);
    processText(dialogueData);
    generateMarkov();
});
