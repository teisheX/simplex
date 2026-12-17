<div align="center">

# Método Simplex

**Resolve problemas de Programação Linear mostrando cada passo do algoritmo**

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)

</div>

---

## Sobre

Projeto acadêmico de Sistemas de Informação na Universidade Estadual de Goiás. Você informa o problema e acompanha a resolução da tabela inicial até a solução ótima, sem caixa-preta.

## Funcionalidades

- Número de variáveis e de restrições configurável
- Montagem automática da tabela inicial
- Escolha da coluna e da linha pivô
- Exibição de cada iteração do pivoteamento
- Teste de otimalidade e resultado final

> Escopo: problemas de maximização com restrições do tipo `≤`.

## Como funciona

```mermaid
flowchart TD
    A["Dados do problema"] --> B["Monta a tabela inicial"]
    B --> C{"É ótima?"}
    C -->|Sim| G["Mostra a solução"]
    C -->|Não| D["Escolhe a coluna pivô"]
    D --> E["Escolhe a linha pivô"]
    E --> F["Pivoteamento"]
    F --> C
```

## Como rodar

Sem instalação e sem dependências:

```bash
git clone https://github.com/teisheX/simplex.git
```

Depois é só abrir o `index.html` no navegador.

---

<div align="center">Feito por <a href="https://github.com/teisheX">Victor Lino</a></div>
