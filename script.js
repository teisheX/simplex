/*
  Sistema Simplex
  Implementação em JavaScript seguindo paradigma procedural.

  Escopo:
  - Problemas de maximização
  - Restrições do tipo <=
  - Variáveis não negativas
*/

// Gera os campos de entrada conforme a quantidade de variáveis e restrições
function gerarFormulario() {
  const qtdVariaveis = parseInt(document.getElementById("qtdVariaveis").value);
  const qtdRestricoes = parseInt(document.getElementById("qtdRestricoes").value);

  const areaFormulario = document.getElementById("areaFormulario");
  const areaResultados = document.getElementById("areaResultados");

  areaResultados.classList.add("oculto");
  areaResultados.innerHTML = "";

  if (qtdVariaveis <= 0 || qtdRestricoes <= 0) {
    alert("Informe quantidades válidas.");
    return;
  }

  let html = `
    <h2>Entrada dos Dados</h2>
    <p class="descricao">
      Informe os coeficientes da função objetivo e das restrições.
    </p>

    <h3>Função Objetivo</h3>
    <p>Maximizar Z:</p>

    <div class="linha-coeficientes">
  `;

  for (let i = 1; i <= qtdVariaveis; i++) {
    html += `
      <input type="number" id="obj_${i}" value="${i === 1 ? 3 : 5}" step="any">
      <span>x${i}</span>
      ${i < qtdVariaveis ? '<span class="operador">+</span>' : ""}
    `;
  }

  html += `
    </div>

    <h3>Restrições</h3>
  `;

  for (let r = 1; r <= qtdRestricoes; r++) {
    html += `<div class="linha-coeficientes">`;

    for (let v = 1; v <= qtdVariaveis; v++) {
      let valorPadrao = obterValorPadraoRestricao(r, v);

      html += `
        <input type="number" id="rest_${r}_${v}" value="${valorPadrao}" step="any">
        <span>x${v}</span>
        ${v < qtdVariaveis ? '<span class="operador">+</span>' : ""}
      `;
    }

    let bPadrao = r === 1 ? 8 : 4;

    html += `
      <span class="operador">≤</span>
      <input type="number" id="b_${r}" value="${bPadrao}" step="any">
    </div>`;
  }

  html += `
    <button onclick="resolverSimplex()" class="btn btn-secundario">
      Resolver Simplex
    </button>
  `;

  areaFormulario.innerHTML = html;
  areaFormulario.classList.remove("oculto");
}

// Valores de exemplo para facilitar apresentação ao vivo
function obterValorPadraoRestricao(restricao, variavel) {
  const exemplo = {
    "1_1": 2,
    "1_2": 3,
    "2_1": 2,
    "2_2": 1
  };

  const chave = `${restricao}_${variavel}`;
  return exemplo[chave] !== undefined ? exemplo[chave] : 1;
}

// Coleta os dados digitados pelo usuário
function coletarDados() {
  const qtdVariaveis = parseInt(document.getElementById("qtdVariaveis").value);
  const qtdRestricoes = parseInt(document.getElementById("qtdRestricoes").value);

  const funcaoObjetivo = [];
  const restricoes = [];
  const limites = [];

  for (let i = 1; i <= qtdVariaveis; i++) {
    const valor = parseFloat(document.getElementById(`obj_${i}`).value);
    funcaoObjetivo.push(isNaN(valor) ? 0 : valor);
  }

  for (let r = 1; r <= qtdRestricoes; r++) {
    const linhaRestricao = [];

    for (let v = 1; v <= qtdVariaveis; v++) {
      const valor = parseFloat(document.getElementById(`rest_${r}_${v}`).value);
      linhaRestricao.push(isNaN(valor) ? 0 : valor);
    }

    const limite = parseFloat(document.getElementById(`b_${r}`).value);

    restricoes.push(linhaRestricao);
    limites.push(isNaN(limite) ? 0 : limite);
  }

  return {
    qtdVariaveis,
    qtdRestricoes,
    funcaoObjetivo,
    restricoes,
    limites
  };
}

// Monta a tabela inicial do Simplex
function montarTabelaSimplex(dados) {
  const tabela = [];
  const nomesBase = [];

  // Linhas das restrições
  for (let i = 0; i < dados.qtdRestricoes; i++) {
    const linha = [];

    // Variáveis de decisão
    for (let j = 0; j < dados.qtdVariaveis; j++) {
      linha.push(dados.restricoes[i][j]);
    }

    // Variáveis de folga
    for (let f = 0; f < dados.qtdRestricoes; f++) {
      linha.push(i === f ? 1 : 0);
    }

    // Lado direito
    linha.push(dados.limites[i]);

    tabela.push(linha);
    nomesBase.push(`F${i + 1}`);
  }

  // Linha da função objetivo
  const linhaZ = [];

  for (let j = 0; j < dados.qtdVariaveis; j++) {
    linhaZ.push(-dados.funcaoObjetivo[j]);
  }

  for (let f = 0; f < dados.qtdRestricoes; f++) {
    linhaZ.push(0);
  }

  linhaZ.push(0);

  tabela.push(linhaZ);

  return {
    tabela,
    nomesBase
  };
}

// Cria os nomes das colunas
function criarNomesColunas(qtdVariaveis, qtdRestricoes) {
  const colunas = [];

  for (let i = 1; i <= qtdVariaveis; i++) {
    colunas.push(`x${i}`);
  }

  for (let i = 1; i <= qtdRestricoes; i++) {
    colunas.push(`F${i}`);
  }

  colunas.push("LD");

  return colunas;
}

// Verifica se a solução já é ótima
function verificarOtimalidade(tabela) {
  const ultimaLinha = tabela[tabela.length - 1];

  for (let i = 0; i < ultimaLinha.length - 1; i++) {
    if (ultimaLinha[i] < 0) {
      return false;
    }
  }

  return true;
}

// Encontra a coluna pivô
function encontrarColunaPivo(tabela) {
  const ultimaLinha = tabela[tabela.length - 1];
  let menorValor = 0;
  let colunaPivo = -1;

  for (let i = 0; i < ultimaLinha.length - 1; i++) {
    if (ultimaLinha[i] < menorValor) {
      menorValor = ultimaLinha[i];
      colunaPivo = i;
    }
  }

  return colunaPivo;
}

// Encontra a linha pivô usando o teste da razão mínima
function encontrarLinhaPivo(tabela, colunaPivo) {
  let menorRazao = Infinity;
  let linhaPivo = -1;

  for (let i = 0; i < tabela.length - 1; i++) {
    const valorColuna = tabela[i][colunaPivo];
    const ladoDireito = tabela[i][tabela[i].length - 1];

    if (valorColuna > 0) {
      const razao = ladoDireito / valorColuna;

      if (razao < menorRazao) {
        menorRazao = razao;
        linhaPivo = i;
      }
    }
  }

  return linhaPivo;
}

// Realiza o pivoteamento e gera uma nova tabela
function realizarPivoteamento(tabela, linhaPivo, colunaPivo) {
  const novaTabela = copiarTabela(tabela);
  const elementoPivo = novaTabela[linhaPivo][colunaPivo];

  // Divide a linha pivô pelo elemento pivô
  for (let j = 0; j < novaTabela[linhaPivo].length; j++) {
    novaTabela[linhaPivo][j] = novaTabela[linhaPivo][j] / elementoPivo;
  }

  // Zera os demais elementos da coluna pivô
  for (let i = 0; i < novaTabela.length; i++) {
    if (i !== linhaPivo) {
      const fator = novaTabela[i][colunaPivo];

      for (let j = 0; j < novaTabela[i].length; j++) {
        novaTabela[i][j] = novaTabela[i][j] - fator * novaTabela[linhaPivo][j];
      }
    }
  }

  return novaTabela;
}

// Copia a tabela para evitar alteração direta
function copiarTabela(tabela) {
  return tabela.map(linha => linha.slice());
}

// Arredonda valores para melhor visualização
function formatarNumero(valor) {
  if (Math.abs(valor) < 0.0000001) {
    valor = 0;
  }

  return Number(valor).toFixed(4);
}

// Exibe uma tabela do Simplex
function exibirTabela(tabela, nomesBase, colunas, titulo) {
  let html = `
    <h3>${titulo}</h3>
    <div class="tabela-container">
      <table>
        <thead>
          <tr>
            <th>Base</th>
  `;

  for (let coluna of colunas) {
    html += `<th>${coluna}</th>`;
  }

  html += `
          </tr>
        </thead>
        <tbody>
  `;

  for (let i = 0; i < tabela.length; i++) {
    html += `<tr>`;

    if (i === tabela.length - 1) {
      html += `<td><strong>Z</strong></td>`;
    } else {
      html += `<td><strong>${nomesBase[i]}</strong></td>`;
    }

    for (let j = 0; j < tabela[i].length; j++) {
      html += `<td>${formatarNumero(tabela[i][j])}</td>`;
    }

    html += `</tr>`;
  }

  html += `
        </tbody>
      </table>
    </div>
  `;

  return html;
}

// Resolve o Simplex completo
function resolverSimplex() {
  const dados = coletarDados();
  const areaResultados = document.getElementById("areaResultados");

  let { tabela, nomesBase } = montarTabelaSimplex(dados);
  const colunas = criarNomesColunas(dados.qtdVariaveis, dados.qtdRestricoes);

  let html = `
    <h2>Resolução pelo Método Simplex</h2>
    <p class="descricao">
      Abaixo estão a tabela inicial, as iterações realizadas e o resultado final.
    </p>
  `;

  html += exibirTabela(tabela, nomesBase, colunas, "Tabela Inicial");

  let iteracao = 1;
  const limiteIteracoes = 50;

  while (!verificarOtimalidade(tabela) && iteracao <= limiteIteracoes) {
    const colunaPivo = encontrarColunaPivo(tabela);
    const linhaPivo = encontrarLinhaPivo(tabela, colunaPivo);

    if (linhaPivo === -1) {
      html += `
        <div class="alerta">
          <strong>Problema sem solução limitada.</strong>
          Não foi possível encontrar uma linha pivô válida.
        </div>
      `;

      areaResultados.innerHTML = html;
      areaResultados.classList.remove("oculto");
      return;
    }

    const elementoPivo = tabela[linhaPivo][colunaPivo];
    const variavelEntra = colunas[colunaPivo];
    const variavelSai = nomesBase[linhaPivo];

    html += `
      <div class="info-iteracao">
        <strong>Iteração ${iteracao}</strong><br>
        Variável que entra na base: <strong>${variavelEntra}</strong><br>
        Variável que sai da base: <strong>${variavelSai}</strong><br>
        Elemento pivô: <strong>${formatarNumero(elementoPivo)}</strong>
      </div>
    `;

    nomesBase[linhaPivo] = variavelEntra;
    tabela = realizarPivoteamento(tabela, linhaPivo, colunaPivo);

    html += exibirTabela(tabela, nomesBase, colunas, `Tabela após a Iteração ${iteracao}`);

    iteracao++;
  }

  if (iteracao > limiteIteracoes) {
    html += `
      <div class="alerta">
        O limite de iterações foi atingido. Verifique os dados informados.
      </div>
    `;
  } else {
    html += exibirResultadoFinal(tabela, nomesBase, dados);
  }

  areaResultados.innerHTML = html;
  areaResultados.classList.remove("oculto");
}

// Exibe o resultado final
function exibirResultadoFinal(tabela, nomesBase, dados) {
  const valoresVariaveis = {};

  for (let i = 1; i <= dados.qtdVariaveis; i++) {
    valoresVariaveis[`x${i}`] = 0;
  }

  for (let i = 0; i < nomesBase.length; i++) {
    const nome = nomesBase[i];

    if (valoresVariaveis.hasOwnProperty(nome)) {
      valoresVariaveis[nome] = tabela[i][tabela[i].length - 1];
    }
  }

  const valorZ = tabela[tabela.length - 1][tabela[0].length - 1];

  let html = `
    <div class="resultado-final">
      <h3>Resultado Final</h3>
      <p><strong>Solução ótima encontrada.</strong></p>
  `;

  for (let i = 1; i <= dados.qtdVariaveis; i++) {
    html += `<p>x${i} = <strong>${formatarNumero(valoresVariaveis[`x${i}`])}</strong></p>`;
  }

  html += `
      <p>Valor máximo da função objetivo:</p>
      <p><strong>Z = ${formatarNumero(valorZ)}</strong></p>
    </div>
  `;

  return html;
}