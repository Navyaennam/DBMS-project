// SPDX-License-Identifier: MIT
pragma solidity ^0.8.13;

contract TransferFromAccount2ToAccount1 {
    address public account1 = 0x467524A439A5a8F56CaC80818d0AEE9D56f3CAb0;
    address public account2 = 0xcF436cFdeF2FF746a822D1ECAf178D31665B7537;

    function transfer() public payable {
        require(msg.sender == account2, "Only account 2 can initiate transfers");
        require(msg.value > 0, "Amount must be greater than zero");

        payable(account1).transfer(msg.value);
    }

    // Function to receive Ether
    receive() external payable {}
}
