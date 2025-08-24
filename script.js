// Preenche a função 'upDate' para lidar com os eventos onmouseover e onfocus
function upDate(previewPic){
    console.log("Evento acionado. 'onmouseover' ou 'onfocus'.");
    console.log("Alt da imagem: " + previewPic.alt);
    console.log("Fonte da imagem: " + previewPic.src);

    const imageDiv = document.getElementById('image');
    imageDiv.innerHTML = previewPic.alt;
    imageDiv.style.backgroundImage = "url('" + previewPic.src + "')";
}

// Preenche a função 'unDo' para lidar com os eventos onmouseout e onblur
function unDo(){
    console.log("Evento acionado. 'onmouseout' ou 'onblur'.");
    
    const imageDiv = document.getElementById('image');
    imageDiv.style.backgroundImage = "url('')";
    imageDiv.innerHTML = "Passe o mouse ou navegue com o teclado para ver a imagem aqui.";
}

// Preenche a função para adicionar o atributo tabindex a todas as imagens da galeria
function addTabindex() {
    console.log("Evento 'onload' acionado. Adicionando tabindex às imagens.");
    const images = document.querySelectorAll('.previewPic');
    
    // Loop for para percorrer cada imagem
    for (let i = 0; i < images.length; i++) {
        images[i].setAttribute('tabindex', '0');
        console.log("Atributo tabindex='0' adicionado à imagem " + (i + 1));
    }
}