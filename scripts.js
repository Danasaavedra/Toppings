const primero = document.getElementById('taj-mahal')
const segundo = document.getElementById('cristo-redentor')
const tercero = document. getElementById('coliseo-romano')
const cuarto = document.getElementById('muralla-china')

primero.addEventListener('click', function() {
    document.body.style.background = "url('img/taj-mahal.jpg')no-repeat center/cover";
})

segundo.addEventListener('click', function() {
    document.body.style.background = "url('img/cristo-redentor.jpg') center / cover no-repeat";
})

tercero.addEventListener('click', function() {
    document.body.style.background = "url('img/coliseo_romano.jpg') center / cover no-repeat";
})

cuarto.addEventListener('click', function() {
    document.body.style.background = "url('img/muralla-china.jpg') center / cover no-repeat";
})