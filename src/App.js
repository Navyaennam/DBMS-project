
import React, { useState } from 'react';
import Web3 from 'web3';
import EtherTransferContract from './contracts/EtherTransfer.json'; // Your compiled smart contract ABI

const App = () => {
  const [web3, setWeb3] = useState(null);
  const [contract, setContract] = useState(null);

  const initWeb3 = async () => {
    if (window.ethereum) {
      const web3 = new Web3(window.ethereum);
      await window.ethereum.enable(); // Enable Metamask or other Ethereum provider
      setWeb3(web3);

      const networkId = await web3.eth.net.getId();
      const deployedNetwork = EtherTransferContract.networks[networkId];
      const instance = new web3.eth.Contract(
        EtherTransferContract.abi,
        deployedNetwork && deployedNetwork.address,
      );
      setContract(instance);
    } else {
      console.log('Web3 not found. Please install Metamask or another Web3 provider.');
    }
  };

  const transferEther = async () => {
    const accounts = await web3.eth.getAccounts();
    const amountToSend = web3.utils.toWei('0.1', 'ether'); // Example: 0.1 ether
    const recipientAddress = '0xRecipientAddress'; // Replace with actual recipient address

    await contract.methods.transferEther(recipientAddress).send({
      from: accounts[0],
      value: amountToSend,
    });

    console.log('Ether transferred successfully!');
  };

  return (
    <div>
      <button onClick={transferEther}>Transfer Ether</button>
      
    </div>
  );
};

export default App;
