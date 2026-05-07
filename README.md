# ✖️ Desenhador de X no Terminal

Um script em JavaScript (Node.js) que desenha um **X** no terminal usando caracteres especiais, com tamanho definido pelo usuário.

---

## 📋 Como funciona

O script recebe um número `tamanho` e percorre uma grade imaginária de `tamanho x tamanho` posições. Para cada célula, ele decide qual caractere desenhar com base na posição:

| Condição | Caractere | Representa |
|---|---|---|
| `i == c` | `╲` | Diagonal principal (canto superior esquerdo → inferior direito) |
| `i + c == tamanho - 1` | `╱` | Diagonal secundária (canto superior direito → inferior esquerdo) |
| As duas ao mesmo tempo | `╳` | Centro do X (onde as diagonais se cruzam) |
| Nenhuma | ` ` | Espaço vazio |

---

## 🚀 Como usar

**Pré-requisito:** ter o [Node.js](https://nodejs.org/) instalado.

```bash
node string.js <tamanho>
```

**Exemplo com tamanho 5:**

```bash
node string.js 5
```

```
 ╲   ╱
  ╲ ╱
   ╳
  ╱ ╲
 ╱   ╲
```

**Exemplo com tamanho 7:**

```bash
node string.js 7
```

```
 ╲     ╱
  ╲   ╱
   ╲ ╱
    ╳
   ╱ ╲
  ╱   ╲
 ╱     ╲
```

---

## 🛠️ Tecnologias

- JavaScript (Node.js)
- `process.argv` para leitura de argumentos do terminal
- `parseInt()` para conversão de tipo
- Laços `for` aninhados para percorrer a grade
- Caracteres Unicode: `╲`, `╱`, `╳`

---

## 💡 Aprendizados

Este projeto pratica:
- Uso de laços `for` aninhados para simular uma grade 2D
- Lógica de posicionamento com índices (`i` e `c`)
- Construção de strings linha a linha antes de imprimir
- Uso de caracteres Unicode para criar arte no terminal
