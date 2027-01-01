# Gerador de Escalas — Testemunho Público

Aplicação para organizar as escalas de quarta-feira e sábado, considerando a disponibilidade dos participantes, as restrições de pares e o histórico de duplas.

> **Privacidade:** o repositório não contém uma lista de pessoas. Os participantes são cadastrados no navegador ou importados de uma cópia de segurança. Não publique dados reais neste repositório.

## Instalar e abrir no Windows

### 1. Instalar o Node.js

1. Aceda a [nodejs.org](https://nodejs.org/) e descarregue a versão **LTS para Windows**.
2. Abra o instalador descarregado e siga os passos, mantendo as opções predefinidas. O npm é instalado juntamente com o Node.js.
3. Ao terminar, feche e volte a abrir quaisquer janelas do terminal.

### 2. Descarregar o programa

1. Abra a [página do projeto no GitHub](https://github.com/NicholasNeto/gerador-escala-congregacao).
2. Clique no botão verde **Code** e depois em **Download ZIP**.
3. Na pasta **Transferências/Downloads**, clique com o botão direito no ficheiro ZIP, escolha **Extrair Tudo** e siga as instruções.
4. Abra a pasta extraída até encontrar o ficheiro `package.json` (que pode aparecer como `package` no Windows) e a pasta `src`. Guarde essa pasta num local onde a possa encontrar novamente.

### 3. Iniciar o programa pela primeira vez

1. Na pasta onde está o ficheiro `package.json`, clique na barra de endereço do Explorador de Ficheiros.
2. Escreva `cmd` e prima **Enter**. Abre-se uma janela preta do **Prompt de Comando** já na pasta correta.
3. Na janela preta, escreva o comando abaixo e prima **Enter**. Aguarde até terminar; é necessária ligação à internet.

   ```cmd
   npm install
   ```

4. Depois, escreva o comando seguinte e prima **Enter**:

   ```cmd
   npm run dev
   ```

5. Abra o navegador e escreva o endereço apresentado na janela preta, por exemplo `http://localhost:5173`. Mantenha essa janela aberta enquanto utiliza o programa.
6. Para parar o programa, volte à janela preta e prima **Ctrl+C**. Se for solicitada confirmação, siga a indicação apresentada.

> Se aparecer que `node` ou `npm` não é reconhecido, confirme que instalou o Node.js e abra uma nova janela do Prompt de Comando. Se o endereço apresentado for diferente, use o indicado na janela.

### 4. Importar os participantes

Na primeira utilização, a lista está vazia. Receba o JSON dos participantes por um meio privado, selecione **Restaurar Cópia** na secção **Irmãos**, escolha o ficheiro e confirme. O ficheiro com dados pessoais **não está incluído no GitHub**.

### Abrir novamente noutro dia

1. Abra a pasta extraída onde está `package.json`.
2. Clique na barra de endereço, escreva `cmd` e prima **Enter**.
3. Escreva `npm run dev`, prima **Enter** e abra no **mesmo navegador** o **mesmo endereço** usado anteriormente.

Não é necessário repetir `npm install` nem importar o JSON novamente, desde que os dados do navegador tenham sido preservados. Use **Guardar Cópia** regularmente para criar uma cópia JSON atualizada e guarde-a num local privado. O ficheiro importado não é atualizado automaticamente.

## Instalar utilizando Git

Em qualquer sistema, é também possível descarregar o projeto com Git. É necessário ter [Node.js](https://nodejs.org/) e npm instalados; recomenda-se Node.js 20.19 ou superior.

1. Abra o terminal e confirme a instalação:

   ```bash
   node --version
   npm --version
   ```

2. Descarregue o projeto e entre na pasta:

   ```bash
   git clone https://github.com/NicholasNeto/gerador-escala-congregacao.git
   cd gerador-escala-congregacao
   ```

   Em alternativa, descarregue o ZIP pelo GitHub, extraia-o e abra o terminal na pasta extraída.

3. Instale as dependências e inicie a aplicação:

   ```bash
   npm install
   npm run dev
   ```

4. Abra no navegador o endereço apresentado no terminal, por exemplo `http://localhost:5173`. Mantenha o terminal aberto enquanto utiliza a aplicação. Para parar o servidor, prima **Ctrl+C**.

Na primeira utilização, a lista de participantes estará vazia. Cadastre as pessoas ou restaure uma cópia JSON existente, conforme explicado abaixo.

## Utilizar noutro computador

1. Transfira o ficheiro JSON com os dados dos participantes por um meio privado. **O ficheiro não está incluído neste repositório.** Se tiver dados mais recentes na versão anterior, use **Guardar Cópia** nessa versão para obter uma cópia atualizada.
2. No outro computador, instale o Node.js e siga os passos para [Windows](#instalar-e-abrir-no-windows) ou para [instalar utilizando Git](#instalar-utilizando-git).
3. Abra o endereço apresentado no terminal. Em **Irmãos**, selecione **Restaurar Cópia**, escolha o JSON recebido e confirme a importação.
4. Trabalhe normalmente: as alterações aos participantes e horários ficam guardadas no navegador desse computador. Não é necessário importar o JSON novamente a cada utilização.
5. Ao terminar, selecione **Guardar Cópia** e guarde o novo JSON num local privado. Repita regularmente: o ficheiro recebido não é atualizado automaticamente.

Para voltar a utilizar a aplicação mais tarde, abra o terminal na pasta do projeto, execute `npm run dev` e aceda ao mesmo endereço no mesmo navegador. Restaurar uma cópia novamente substitui os dados atuais; faça primeiro uma cópia se precisar de os preservar.

## Funcionalidades

### Participantes e disponibilidades

Na secção **Adicionar / Editar Participante**, preencha:

| Informação | Como utilizar |
|---|---|
| Nome | Obrigatório; use um nome diferente para cada pessoa. |
| Género | Selecione irmão ou irmã, para aplicar as regras de pares. |
| Cônjuge | Opcional; escreva o nome do participante que é o cônjuge. |
| Grupo familiar | Opcional; use o mesmo nome de grupo em cada familiar, por exemplo `Família Silva`. |
| Restrição de pares | Opcional; marque para sair apenas com pessoas do mesmo género, com exceção de familiares. |
| Horários | Selecione pelo menos um horário em que a pessoa esteja disponível. |

Selecione **Adicionar à Lista**. Na lista é possível pesquisar, editar, suspender temporariamente, reativar ou remover participantes. Pessoas suspensas não entram na geração da escala. **Limpar Lista** remove os participantes, a contagem antiga, as datas excluídas e as edições manuais de pares; as escalas arquivadas permanecem no histórico.

### Critérios de pares e família

- Um irmão ou uma irmã pode ter a restrição de sair apenas com pessoas do mesmo género.
- Familiares de outro género podem formar par: indique o mesmo grupo familiar nos respetivos cadastros, ou indique o cônjuge pelo nome.
- Familiares não são obrigados a sair sempre juntos. A geração considera as disponibilidades, o equilíbrio de turnos, o histórico e a frequência das duplas.
- A aplicação evita designar a mesma pessoa mais de uma vez no mesmo dia. Quando não há duas pessoas elegíveis para um horário, a célula aparece com `—`.

### Gerar e editar a escala

1. Em **Mês, Locais e Personalização**, selecione o mês e o ano.
2. Exclua datas necessárias, como dias de assembleia ou congresso. Também pode alterar os locais, o texto do rodapé e as imagens.
3. A escala é gerada automaticamente à medida que os dados são alterados. Consulte a contagem de turnos apresentada acima da tabela.
4. Para ajustar uma designação, edite diretamente a célula do **Par Principal**. Para o histórico reconhecer a dupla, escreva dois nomes separados por `/`, por exemplo `Ana / Maria`. As células **Ajudantes** também podem ser editadas.
5. Use **Baralhar Novamente** para gerar outra distribuição. Após confirmação, as edições manuais dos pares desse mês são apagadas. **Limpar Ajudantes do Mês** apaga os ajudantes desse mês após confirmação.

As alterações manuais são permitidas mesmo que não respeitem os critérios automáticos; confirme a escala antes de a arquivar ou partilhar.

### Arquivar e consultar o histórico

- Selecione **Confirmar / Arquivar escala** para guardar no histórico as duplas visíveis, com data e horário.
- O botão **Histórico de duplas** mostra as designações arquivadas e quantas vezes cada dupla saiu junta.
- É mantido um registo por mês. Arquivar novamente o mesmo mês solicita confirmação para substituir o registo anterior.
- **Próximo Mês** não arquiva automaticamente e avisa se a escala atual não estiver arquivada ou tiver sido alterada.
- O histórico identifica as pessoas pelos nomes escritos na escala. Alterar um nome não atualiza as designações já arquivadas.

O histórico de uma versão antiga que guardava apenas o total de turnos por pessoa não permite recuperar as duplas anteriores. Essa contagem individual continua a ser considerada na geração após a importação.

### Lista de aprovados

Selecione **Lista de irmãos aprovados** para visualizar a lista por ordem alfabética, com o aviso de confidencialidade. A lista inclui também participantes temporariamente suspensos.

O cabeçalho desta lista está definido como **Congregação Valença**. O campo **Título da Congregação** não altera esse cabeçalho na versão atual.

### Exportação e impressão

- **Imprimir / Guardar PDF** abre a janela de impressão do navegador. Escolha **Guardar como PDF** no destino; para a escala, utilize A4 na horizontal, se necessário.
- **Guardar escala PNG** cria uma imagem da escala pronta para partilhar.
- Na lista de aprovados há botões próprios para **Imprimir / Guardar PDF** e **Guardar PNG**.
- **Exportar CSV** descarrega a escala em formato que pode ser aberto numa folha de cálculo.

## Dados locais e cópias de segurança

Os participantes, configurações, edições manuais e histórico são guardados no armazenamento local (`localStorage`) do navegador, neste dispositivo. A aplicação não tem conta de utilizador, base de dados remota nem sincronização automática entre dispositivos.

- Use o mesmo navegador e o mesmo endereço da aplicação para voltar aos dados. Outro navegador, computador, protocolo ou porta pode apresentar uma lista vazia.
- Limpar os dados do navegador, usar navegação privada ou perder acesso ao dispositivo pode apagar os dados.
- Use **Guardar Cópia** regularmente para descarregar um ficheiro JSON com os dados e configurações. Guarde-o num local seguro e privado: contém informações pessoais e não é encriptado pela aplicação.
- Use **Restaurar Cópia** para selecionar um JSON guardado. Após confirmação, a importação **substitui os dados atuais**.
- Não coloque o JSON de dados pessoais na pasta do projeto nem o envie para o GitHub. Trate também as escalas, imagens e listas exportadas como documentos confidenciais.
- Imagens personalizadas ocupam espaço no navegador. Se o limite de armazenamento for excedido, a aplicação apresenta um aviso; guarde uma cópia e reduza as imagens, se necessário.

### Trazer dados da versão HTML anterior

Na versão anterior, selecione **Guardar Cópia**. Na nova aplicação, selecione **Restaurar Cópia** e escolha o ficheiro JSON. Uma migração automática das chaves antigas só é possível quando ambas as versões utilizam a mesma origem do navegador; abrir um ficheiro HTML diretamente e usar `localhost`, por exemplo, normalmente são origens diferentes. A migração não apaga os dados antigos.

## Comandos úteis

```bash
npm test       # Executa os testes da lógica
npm run build  # Gera a versão de produção na pasta dist
```

O código da interface está em `src/components`, as regras de geração e o histórico em `src/domain`, e a persistência e exportação em `src/services`.
