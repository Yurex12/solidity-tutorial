const HDWalletProvider = require('@truffle/hdwallet-provider');
const { Web3 } = require('web3');
const { interface, bytecode } = require('./compile');

const provider = new HDWalletProvider(
  'fix divorce remember height glow proud act drum click steak slam potato',
  'https://sepolia.infura.io/v3/4754319bc46c4e7c900068935f8d2ee1'
);

const web3 = new Web3(provider);

async function deploy() {
  const accounts = await web3.eth.getAccounts();
  console.log('Account', accounts[0]);

  const result = await new web3.eth.Contract(JSON.parse(interface))
    .deploy({ data: bytecode, arguments: ['Hi there!'] })
    .send({ from: accounts[0], gas: '1000000' });

  console.log(result.options.address);
  provider.engine.stop();
}

deploy();

// 4754319bc46c4e7c900068935f8d2ee1

// https://mainnet.infura.io/v3/4754319bc46c4e7c900068935f8d2ee1
