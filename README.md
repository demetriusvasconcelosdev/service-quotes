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

Informe duas unidades de R$ 350,00 e aplique 10% de desconto. O orçamento começa como rascunho de R$ 630,00. Marque o envio e depois a aprovação. O total permanece o mesmo nas três etapas.

_Interface executada localmente com React Native Web. A captura não inclui recursos nativos, como notificações e alertas do sistema._

| Novo orçamento | Rascunho | Enviado | Aprovado |
| --- | --- | --- | --- |
| <img src="docs/fluxo/1.png" width="310" alt="Novo orçamento"> | <img src="docs/fluxo/2.png" width="310" alt="Rascunho"> | <img src="docs/fluxo/3.png" width="310" alt="Enviado"> | <img src="docs/fluxo/4.png" width="310" alt="Aprovado"> |
<!-- /fluxo -->
