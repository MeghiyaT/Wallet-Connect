# WalletConnect DApp 🚀

A simple decentralized application (DApp) built with Solidity and WalletConnect.  
It allows users to connect their wallet and interact with a smart contract.

---

## 📌 Features
- Connect wallet via **WalletConnect**
- Read & update a message stored on the blockchain
- Frontend built with plain HTML + JS (no Hardhat)

---

## 🛠️ Tech Stack
- Solidity (0.8.x)
- Remix (for deployment)
- Web3.js
- WalletConnect
- Infura (RPC provider)

---

## 📂 Project Structure
```
walletconnect-dapp/
│── contracts/        # Solidity smart contracts
│── frontend/         # HTML, JS, CSS frontend
│── README.md         # Documentation
```

---

## ⚡ How to Run

1. Deploy the contract in `contracts/MyContract.sol` using [Remix](https://remix.ethereum.org/).
2. Copy the deployed **contract address** and **ABI**.
3. Replace them in `frontend/app.js`.
4. Open `frontend/index.html` in a browser.
5. Connect wallet with WalletConnect and interact 🎉

---

## 📜 License
This project is licensed under the **MIT License**.
