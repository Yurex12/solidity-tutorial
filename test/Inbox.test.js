const assert = require('assert');
const ganache = require('ganache');
const { Web3 } = require('web3');

const { interface, bytecode } = require('../compile.js');

const web3 = new Web3(ganache.provider());

let accounts;
let inbox;

beforeEach(async () => {
  // Get the accounts
  accounts = await web3.eth.getAccounts();

  // Deploy the contract on an account
  inbox = await new web3.eth.Contract(JSON.parse(interface))
    .deploy({ data: bytecode, arguments: ['Hi there!'] })
    .send({ from: accounts[0], gas: '1000000' });
});

describe('Inbox', () => {
  it('deploy a contract', () => {
    assert.ok(inbox.options.address);
  });
  it('has a default message', async () => {
    const message = await inbox.methods.message().call();
    assert.equal(message, 'Hi there!');
  });

  it('sets the message', async () => {
    await inbox.methods.setMessage('Bye there!').send({ from: accounts[0] });
    const message = await inbox.methods.message().call();
    assert.equal(message, 'Bye there!');
  });
});

// https://sepolia.infura.io/v3/e64c58c91f224a798425c1bd8ee2b51b
// e64c58c91f224a798425c1bd8ee2b51b
