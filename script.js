const randomButton = document.getElementById('brandom');
const resetButton = document.getElementById('breset');
const choiceImage = document.getElementById('choice-image');
const choiceText = document.getElementById('choice-text');

const choices = ['rock','scissor','paper'];

const choiceTranslations = {
    rock: 'ค้อน',
    scissor: 'กรรไกร',
    paper: 'กระดาษ'
};

function getRandomChoice(){
    const randomIndex = Math.floor(Math.random()*choices.length);
    return choices[randomIndex];
}

randomButton.addEventListener('click',function(){
    const choice = getRandomChoice();
    const choiceT = choiceTranslations[choice];
    //choiceImage.src = `images/${choice}.png`;
    choiceImage.src = 'images/' + choice + '.png'
    //choiceText.innerHTML = `คุณได้ : ${choiceT}`;
    choiceText.innerHTML = 'คุณได้ :' + choiceT;

    randomButton.style.display = 'none';
    resetButton.style.display = 'inline';
})

resetButton.addEventListener('click',function(){
    choiceImage.src = 'images/question.jpg';
    choiceText.innerHTML = 'กดปุ่ม "สุ่ม!" เพื่อเลือก';

    randomButton.style.display = 'inline';
    resetButton.style.display = 'none';

})