# Gerador de Escalas — Testemunho Público

Aplicação React para gerir participantes, disponibilidades, regras de pares, rodízio, dias excluídos, edição da escala, impressão, CSV e cópias JSON. A lista inicial está vazia; adicione participantes ou restaure uma cópia local.

## Executar

Requer Node.js 20.19+ ou 22.12+ e npm.

```bash
npm install
npm run dev
```

Abra o endereço apresentado pelo Vite. Para gerar a versão de produção, execute `npm run build`; para verificar a lógica, `npm test`.

## Dados e migração

Os dados são guardados no `localStorage` do navegador, sem servidor. Exporte cópias JSON regularmente: limpar os dados do navegador pode apagá-los. A nova versão lê as chaves v8/v9 da aplicação original **apenas se estiver na mesma origem** (protocolo, domínio e porta). Como abrir o HTML diretamente e usar o Vite normalmente têm origens diferentes, exporte «Guardar Cópia» na versão antiga e use «Restaurar Cópia» na nova. A migração automática não apaga as chaves antigas.

As edições manuais de pares e ajudantes são persistidas na cópia. Baralhar novamente apaga as edições manuais dos pares do mês após confirmação.

Para permitir familiares de géneros diferentes nas restrições, indique o mesmo **grupo familiar** nos respetivos cadastros; o cônjuge indicado também conta como familiar. A restrição de mesmo género pode ser ativada para irmãos e irmãs. A frequência das duplas é considerada na rotação, mas a disponibilidade e o equilíbrio individual também afetam o resultado.

Use **Confirmar / Arquivar escala** para guardar as duplas visíveis no histórico. Uma escala por mês é mantida: ao arquivar novamente o mesmo mês, é solicitada confirmação para substituir o registo anterior. «Próximo Mês» não arquiva automaticamente e avisa se a escala visível ainda não estiver arquivada. O histórico é incluído nas cópias JSON. Os dados anteriores continham apenas a contagem por pessoa e não permitem recuperar as duplas antigas; essa contagem continua a ser considerada na geração. Os nomes são usados para identificar as pessoas no histórico: alterar um nome não atualiza os registos anteriores.

A lista de aprovados contém todos os participantes, incluindo os temporariamente suspensos, tal como na listagem anterior. Os botões PNG geram imagens localmente; os botões PDF abrem a janela de impressão do navegador, onde pode selecionar «Guardar como PDF».

Imagens são armazenadas no navegador e podem exceder a quota; nesse caso é mostrado um aviso. O rodapé original ou uma imagem personalizada são exibidos como imagens prontas; ao editar o texto sem imagem personalizada, é usado o rodapé textual.

## Estrutura

- `src/components`: interface React.
- `src/domain`: participantes iniciais, configurações e algoritmo de escala.
- `src/services`: persistência, validação e exportação.
- `src/assets`: imagens extraídas do HTML original.
- `src/styles.css`: estilos e regras de impressão.
