let title = document.querySelector('h1');
let box = document.querySelector('.box')
box.addEventListener('click', () => {
    title.style.color = 'black';
    title.style.fontWeight = '900'
    box.style.backgroundColor = 'white';

})