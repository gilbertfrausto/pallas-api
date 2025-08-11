 <img width="2259" height="1006" alt="Image" src="https://github.com/user-attachments/assets/f12e74f0-ebfb-478c-a4d9-5875c8160671" />

## Description
Here are a set of API's used with a hybrid model (Smart Contracts & Backed API's). There were used for the Pallas platform.

## Routes


### Get Request

#### Account
`api/blockchain/` -> the requested account is returned

`api/blockchain/:account` -> account balance is returned

#### NFT

`api/nft/` -> get all NFT's on network json

`api/nft/count` -> get number of NFT's

`api/nft/:id` -> returns nft by ID

`api/nft/ids/:account` -> returns a list of all NFT's by user

### Post Request

#### Wallet

`api/wallet/:account` -> Returns token to the front for specific wallet
