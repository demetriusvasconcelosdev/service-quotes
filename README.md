# Orçamentos de Serviços

Calculate discounted service quotes and track their approval status.

## Run locally

Install dependencies with `npm install`. Run `npm run check` for TypeScript and `npx expo start` to launch the Metro server. Open the app in a compatible Expo client.

Each quote currently contains one service line. Records are stored locally on this device.

## Project structure

The native screen in src/ui consumes quotes rules from src/domain. The state hook accepts a storage contract and uses AsyncStorage through the infrastructure adapter.

## Verification

Run `node --test tests/*.mjs` on Node 24 and `npm run check`.

<!-- fluxo -->
## Fluxo da aplicação

Informe duas unidades de R$ 350,00 e aplique 10% de desconto. O orçamento nasce como rascunho no valor de R$ 630,00.

_Capturas da interface com React Native Web. Recursos nativos do dispositivo não foram exercitados._

| Dados do serviço e desconto | Rascunho com o total calculado |
| --- | --- |
| <img src="docs/fluxo/1.png" width="310" alt="Dados do serviço e desconto"> | <img src="docs/fluxo/2.png" width="310" alt="Rascunho com o total calculado"> |
<!-- /fluxo -->
