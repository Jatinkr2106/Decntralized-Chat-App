
const hre = require("hardhat");

async function main() {
  const ChatApp = await hre.ethers.getContractFactory("ChatApp");
  const chatApp = await ChatApp.deploy();

  await chatApp.waitForDeployment(); //deployed use nhi krna h wo out of version h.

  console.log(` Contract Address: ${chatApp.target}`); //target use krna h address ki jgh.
}


main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
