document.querySelector('button').addEventListener('click', e => {
    const sound = document.querySelector('#clickSound');
    
    sound.currentTime = 0;
    sound.play();
})

let headCount = 0; tailCount = 0;
;


function result() {

    document.querySelector('#letter-head').style.fontWeight = 'normal';
    document.querySelector('#letter-tail').style.fontWeight = 'normal';

    let randomNum = Math.random();
    if (randomNum < 0.5) {
        headCount++;
        document.querySelector('#heads').textContent = headCount ;
        document.querySelector('#letter-head').style.fontWeight = 'bold';
    } else {
        tailCount++;
        document.querySelector('#tails').textContent = tailCount;
        document.querySelector('#letter-tail').style.fontWeight = 'bold';
    }
}