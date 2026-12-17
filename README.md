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

## Exemplo

Uma fábrica faz dois produtos e quer o maior lucro possível com os recursos que tem:

```text
Maximizar   Z = 3x1 + 5x2

Sujeito a   x1        ≤ 4
                 2x2  ≤ 12
            3x1 + 2x2 ≤ 18
            x1, x2 ≥ 0
```

O sistema monta a tabela, mostra em cada iteração quem entra na base, quem sai e qual é o elemento pivô, e chega em **x1 = 2, x2 = 6, Z = 36**.

Se o problema não tiver solução limitada, ele avisa. Há também um limite de 50 iterações como proteção.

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
