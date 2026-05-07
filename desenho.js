const tamanho = parseInt(process.argv[2]);

for (let i = 0; i < tamanho; i++) {
    let linha = " ";

    for (let c = 0; c < tamanho; c++) {

        if (i == c && i + c == tamanho - 1) {
            linha += "╳";
        } 
        else if (i == c) {
            linha += "╲";
        } 
        else if (i + c == tamanho - 1) {
            linha += "╱";
        } 
        else {
            linha += " ";
        }
    }

    console.log(linha);
}