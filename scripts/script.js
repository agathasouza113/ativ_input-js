class Produto{
    constructor(){
        this.nomeDisplay = document.querySelector('#card-nome');
        this.preview = document.querySelector('#card-preview');
        this.modoEdicao = false;
    }

    atualizarTexto(novoTexto){
        this.nomeDisplay.innerText = novoTexto;
    }

    mudarCor(novaCor){
        this.preview.style.backgroundColor = novaCor;
    }

    alterarStatus(){
        this.modoEdicao = !this.modoEdicao;

        if(this.modoEdicao){
            this.preview.style.border = '4px solid #5ed16a'
        } else{
            this.preview.style.border = '4px dashed #f14747'
        }
    }
}

const produto = new Produto();

document.querySelector('#in-nome').addEventListener('input', (event) =>{
    produto.atualizarTexto(event.target.value);
});

document.querySelector('#in-color').addEventListener('input', (event) =>{
    produto.mudarCor(event.target.value);
});

document.querySelector('#card-preview').addEventListener('contextmenu', (event) => {
    event.preventDefault();
    produto.alterarStatus();
});
