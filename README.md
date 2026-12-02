# Detetive Virtual

Jogo de investigação para o trabalho de Pensamento Computacional do 3º ano do Ensino Médio. Em seis casos fictícios, o jogador analisa uma mensagem e escolhe entre **Confiável** e **Suspeita**. Antes de responder, o jogador pode clicar em **Ver pista**, sem perder pontos. Cada resposta libera uma explicação. No final, o relatório mostra o total de acertos e o veredito de cada caso.

## Jogar e editar

1. Extraia o ZIP e abra a pasta `detetive-virtual` no VS Code.
2. Abra `index.html` no navegador para jogar. O projeto funciona com HTML, CSS e JavaScript, mesmo em um computador sem VS Code.
3. Edite os arquivos e recarregue a página para ver o resultado.

| Arquivo | Para que serve |
|---|---|
| `index.html` | Estrutura da página, botões e relatório |
| `style.css` | Estilos e adaptação para telas menores |
| `casos.js` | Mensagens fictícias, pistas, gabaritos e explicações |
| `jogo.js` | Avanço dos casos, correção, pontuação e reinício |

## Como a pista funciona

O botão **Ver pista** revela uma dica do caso atual. É possível ocultar a dica e abri-la de novo enquanto a pergunta estiver sem resposta. Depois do veredito, o botão dá lugar à explicação do caso. Ao avançar ou reiniciar, a pista seguinte começa fechada.

A pista foi implementada com assistência da IA do ChatGPT. Se a atividade escolar exigir o agente do VS Code, essa etapa pode ser feita no editor com uma alteração adicional, como acrescentar um sétimo caso. Compare o código original com a alteração e teste a partida completa.

## O que apresentar

- **Decomposição.** Organizei o problema em leitura da mensagem, veredito, explicação, pontuação e relatório.
- **Reconhecimento de padrões.** Procurei pistas recorrentes, como urgência inesperada e pedidos de dinheiro ou códigos.
- **Abstração.** Representei cada caso com campos de dados e deixei as regras do jogo em um arquivo separado.
- **Algoritmo.** Mostro o caso, comparo a escolha com o gabarito, somo um ponto se acertar e passo para o próximo caso até chegar ao relatório.

## Publicar no GitHub

1. Na conta do aluno, crie um repositório público chamado `detetive-virtual`.
2. Envie o conteúdo da pasta, mantendo o `index.html` na raiz do repositório. Inclua todas as alterações que fizerem parte da entrega.
3. Para abrir o jogo por link, vá a **Settings → Pages**, selecione **Deploy from a branch** e escolha **main** e **/(root)**. Clique em **Save**.
4. Quando o GitHub mostrar o endereço publicado, abra-o em outra aba e jogue ao menos um caso. Guarde o link do repositório e o link do jogo para entregar.

[Documentação do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
