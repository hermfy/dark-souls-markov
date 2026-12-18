const b = Blather({ depth: 1 });

function addMarkov() {
    const maxTotal = parseInt(document.querySelector('input[name="total"]').value);
    generateMarkov(maxTotal);
}

function clearOutput() {
    const output = document.getElementById("output");
    output.innerHTML = "";
}

function generateMarkov(maxTotal = 20, minLength = 35, maxLength = 60) {
    let total = 0;
    let output = document.getElementById("output");
    while (total < maxTotal) {
        s = b.generateFragment()
        if (s.length > minLength && s.length <= maxLength) {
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
