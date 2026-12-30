
let blockchain = [];
let pendingTransactions = [];

async function calculateHash(data) {

    const encodedData = new TextEncoder().encode(data);

    const hashBuffer = await crypto.subtle.digest(
        "SHA-256",
        encodedData
    );

    return Array.from(new Uint8Array(hashBuffer))
        .map(byte => byte.toString(16).padStart(2, "0"))
        .join("");
}

// Add a transaction
function addTransaction() {

    const input = document.getElementById("transactionInput");

    const transaction = input.value.trim();

    if (transaction === "") {
        alert("Please enter a transaction.");
        return;
    }

    pendingTransactions.push(transaction);

    input.value = "";

    displayTransactions();
}

// Display pending transactions
function displayTransactions() {

    const list = document.getElementById("transactionList");

    list.innerHTML = "";

    pendingTransactions.forEach((transaction, index) => {

        const li = document.createElement("li");

        li.textContent = transaction;

        list.appendChild(li);
    });
}

// Create a new block
async function createBlock() {

    if (pendingTransactions.length === 0) {
        alert("Add at least one transaction.");
        return;
    }

    const index = blockchain.length;

    const previousHash = index === 0
        ? "0".repeat(64)
        : blockchain[index - 1].hash;

    const block = {

        index: index,

        timestamp: new Date().toLocaleString(),

        transactions: [...pendingTransactions],

        previousHash: previousHash,

        hash: ""
    };

    const blockData = JSON.stringify({

        index: block.index,

        timestamp: block.timestamp,

        transactions: block.transactions,

        previousHash: block.previousHash

    });

    block.hash = await calculateHash(blockData);

    blockchain.push(block);

    pendingTransactions = [];

    displayTransactions();

    displayBlockchain();
}

// Display blockchain
function displayBlockchain() {

    const container = document.getElementById("blockchain");

    container.innerHTML = "";

    blockchain.forEach(block => {

        const div = document.createElement("div");

        div.className = "block";

        div.innerHTML = `
            <h3>Block ${block.index}</h3>

            <p><b>Timestamp:</b> ${block.timestamp}</p>

            <p><b>Transactions:</b></p>

            <ul>
                ${block.transactions.map(t => `<li>${escapeHTML(t)}</li>`).join("")}
            </ul>

            <p class="previous">
                <b>Previous Hash:</b><br>
                ${block.previousHash}
            </p>

            <p class="hash">
                <b>Current Hash:</b><br>
                ${block.hash}
            </p>
        `;

        container.appendChild(div);
    });
}

// Prevent transaction text from being interpreted as HTML
function escapeHTML(value) {

    return value.replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

// Reset blockchain
function clearBlockchain() {

    blockchain = [];

    pendingTransactions = [];

    displayTransactions();

    displayBlockchain();
}
