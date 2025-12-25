// change and save theme to local storage
const themebtn = document.querySelector('theme__btn')
themebtn.addEventListener('click', () => {
    if(document.body.className == ''){
        document.body.className == 'light'
        localStorage.setItem('portfolio__theme', 'light')
    } else{
        document.body.className =''
         localStorage.setItem('portfolio__theme', '')
    }
})