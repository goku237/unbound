const { ethers } = require("hardhat");
async function main() {
  const UnboundStudio = await ethers.getContractFactory("UnboundStudio");

  const contract = await UnboundStudio.deploy();

  // ethers v6 way
  await contract.waitForDeployment();

  const address = await contract.getAddress();
  console.log("UnboundStudio deployed to:", address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
