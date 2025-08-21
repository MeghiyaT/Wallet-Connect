// Replace with your deployed contract details
const CONTRACT_ADDRESS = "YOUR_CONTRACT_ADDRESS";
const CONTRACT_ABI = []; // Paste your ABI from Remix here

let web3;
let contract;
let accounts;

async function connectWallet() {
  const provider = new WalletConnectProvider.default({
    infuraId: "YOUR_INFURA_KEY", // get from infura.io
  });

  await provider.enable();

  web3 = new Web3(provider);
  accounts = await web3.eth.getAccounts();

  document.getElementById("account").innerText = "Connected: " + accounts[0];

  contract = new web3.eth.Contract(CONTRACT_ABI, CONTRACT_ADDRESS);
  loadMessage();
}

async function loadMessage() {
  const message = await contract.methods.message().call();
  document.getElementById("storedMessage").innerText = message;
}

async function updateMessage() {
  const newMsg = document.getElementById("newMessage").value;
  await contract.methods.updateMessage(newMsg).send({ from: accounts[0] });
  loadMessage();
}
