import { getFullnodeUrl } from "@mysten/sui/client";
import { createNetworkConfig } from "@mysten/dapp-kit";

const { networkConfig, useNetworkVariable, useNetworkVariables } =
  createNetworkConfig({
    devnet: {
      url: getFullnodeUrl("devnet"),
      variables: {
        // TODO: Update with your deployed contract address
        packageId: "0x0",
        platformId: "0x0",
      },
    },
    testnet: {
      url: getFullnodeUrl("testnet"),
      variables: {
        // replacce with your deployed contract address
        packageId:
          "0xe3bf78a3d07c1c8da1f6243ab973fa0228776a0d5131a05a3f44cae4d0e0b95d",
        // replacce with your collection id
        platformId:
          "0x6b6489f8c1eb70845ab6fba1c3b539c00554b9249de7fc7894f306ce8123a024",
      },
    },
    mainnet: {
      url: getFullnodeUrl("mainnet"),
      variables: {
        // TODO: Update with your deployed contract address
        packageId: "0x0",
        platformId: "0x0",
      },
    },
  });

export { useNetworkVariable, useNetworkVariables, networkConfig };