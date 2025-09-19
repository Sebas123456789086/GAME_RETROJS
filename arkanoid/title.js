function drawTitle($sprite) {
    const clipX = 0; 
    const clipY = 0; 
    const clipWidth = 200; 
    const clipHeight = 80; 

    const tempCanvas = document.createElement('canvas');
    tempCanvas.width = clipWidth;
    tempCanvas.height = clipHeight;
    const tempCtx = tempCanvas.getContext('2d');

    tempCtx.drawImage(
        $sprite,//imagen
        clipX,//posicion x de la imagen
        clipY,//posicion y de la imagen
        clipWidth,//ancho de la imagen
        clipHeight,//alto de la imagen
        0,
        0,
        clipWidth,//ancho de la imagen en el canvas
        clipHeight//alto de la imagen en el canvas
    );

    const titleContainer = document.getElementById('title-container');
    const titleImage = new Image();
    titleImage.id = 'title-image';
    titleImage.src = tempCanvas.toDataURL();
    titleContainer.appendChild(titleImage);
}