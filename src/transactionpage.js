import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Web3 from 'web3';
import Header from './header'; // Ensure this component exists
import './transactionpage.css'; // Ensure this CSS file exists

const TransactionPage = () => {
  const navigate = useNavigate();
  const [web3, setWeb3] = useState(null);
  const [account1, setAccount1] = useState('');
  const [account2, setAccount2] = useState('');
  const [error, setError] = useState('');
  const [showNetBankingForm, setShowNetBankingForm] = useState(false);
  const [showCreditCardForm, setShowCreditCardForm] = useState(false);

  useEffect(() => {
    const initWeb3 = async () => {
      try {
        // Check if Web3 is injected by the browser (Metamask)
        if (window.ethereum) {
          const web3Instance = new Web3(window.ethereum);
          await window.ethereum.request({ method: 'eth_requestAccounts' });
          setWeb3(web3Instance);
          const accounts = await web3Instance.eth.getAccounts();
          setAccount1(accounts[0]);
          setAccount2(accounts[1]);
          console.log('Web3 initialized successfully with Metamask');
        } 
        // Legacy dapp browsers...
        else if (window.web3) {
          const web3Instance = new Web3(window.web3.currentProvider);
          setWeb3(web3Instance);
          const accounts = await web3Instance.eth.getAccounts();
          setAccount1(accounts[0]);
          setAccount2(accounts[1]);
          console.log('Legacy Web3 initialized successfully');
        }
        // If no injected web3 instance is detected, fall back to Ganache
        else {
          const provider = new Web3.providers.HttpProvider('http://localhost:7545');
          const web3Instance = new Web3(provider);
          setWeb3(web3Instance);
          const accounts = await web3Instance.eth.getAccounts();
          setAccount1(accounts[0]);
          setAccount2(accounts[1]);
          console.log('Using Ganache provider');
        }
      } catch (error) {
        console.error("Failed to initialize Web3", error);
        setError('Failed to initialize Web3: ' + error.message);
      }
    };

    initWeb3();
  }, []);

  const handleTransfer = async () => {
    if (web3 && account1 && account2) {
      try {
        const amount = web3.utils.toWei('5', 'ether');
        console.log(`Attempting to transfer 5 ETH from ${account2} to ${account1}`);
        
        // Perform the transfer
        const receipt = await web3.eth.sendTransaction({
          from: account2,
          to: account1,
          value: amount,
          gas: 21000 // Standard gas limit for simple transfers
        });

        console.log('Transfer successful', receipt);
        alert('Transfer of 5 ETH successful! Check your wallet for updated balances.');
        
        // Navigate to confirmation page
        const urlParams = new URLSearchParams(window.location.search);
        const role = urlParams.get('role');
        const surveyFee = urlParams.get('surveyFee') || '0';
        navigate(`/confirmationpage?role=${role}&surveyFee=${surveyFee}`);
      } catch (error) {
        console.error('Transfer failed', error);
        setError('Transfer failed: ' + error.message);
      }
    } else {
      setError('Web3 or accounts not initialized');
    }
  };

  return (
    <div>
      <Header />
      <div className="container">
        <h1>Land Registration and Management System</h1>
        <h2>Payment Page</h2>

        {error && <div className="error-message">{error}</div>}

        <div className="payment-method">
          <button id="netBankingBtn" onClick={() => { setShowNetBankingForm(true); setShowCreditCardForm(false); }}>Net Banking</button>
          <button id="creditCardBtn" onClick={() => { setShowNetBankingForm(false); setShowCreditCardForm(true); }}>Credit Card/Debit Card</button>
        </div>

        {showNetBankingForm && (
          <div id="netBankingForm" className="payment-form active">
            <h3>Net Banking</h3>
            <form onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="bank">Select Bank:</label>
              <select id="bank" name="bank">
                <option value="bank1">Bank 1</option>
                <option value="bank2">Bank 2</option>
                <option value="bank3">Bank 3</option>
              </select>
              <button type="button" className="pay-now-button" onClick={handleTransfer}>Pay Now (5 ETH)</button>
            </form>
          </div>
        )}

        {showCreditCardForm && (
          <div id="creditCardForm" className="payment-form active">
            <h3>Credit Card/Debit Card</h3>
            <form onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="name">Name of the Card Holder:</label>
              <input type="text" id="name" name="name" />

              <label htmlFor="cardNumber">Card Number:</label>
              <input type="text" id="cardNumber" name="cardNumber" />

              <label htmlFor="expiryDate">Expiry Date:</label>
              <input type="text" id="expiryDate" name="expiryDate" placeholder="MM/YY" />

              <label htmlFor="cvv">CVV:</label>
              <input type="text" id="cvv" name="cvv" />

              <button type="button" className="pay-now-button" onClick={handleTransfer}>Pay Now (5 ETH)</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default TransactionPage;
