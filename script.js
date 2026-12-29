function calculate() {
    let E = Number(document.getElementById('room-type').value);
    let S = Number(document.getElementById('area').value);
    let H = Number(document.getElementById('height').value);
    let K3 = Number(document.querySelector('input[name="design"]:checked').value);
    let f = Number(document.querySelector('input[name="power"]:checked').value);
    if (E === 0) {
        alert('Пожалуйста, выберите тип помещения!');
        return;
    }
    if (S <= 0 || H <= 0) {
        alert('Площадь и высота потолков должны быть больше нуля!');
        return;
    }
    let K1 = 1.2;
    let K2 = 1.0;
    if (H > 2.7 && H <= 3.0) {
        K2 = 1.2;
    } else if (H > 3.0) {
        K2 = 1.5;
    }
    let F = E * S * K1 * K2 * K3;
    let N = Math.ceil(F / f);
    let resultBox = document.getElementById('result-box');
    let resultText = document.getElementById('result-text');
    resultText.innerHTML = 'Рекомендуемое количество светильников: <b>' + N + ' шт.</b>';
    resultBox.classList.add('show');
}
