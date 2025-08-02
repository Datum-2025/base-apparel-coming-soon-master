const form = document.querySelector('.container_content_form');
const inputEmail = document.querySelector('.container_content_form_email');
const error= document.querySelector('.container_content_form_email-error');
form.addEventListener('submit', (event)=>{
    event.preventDefault()
    const regExp = /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/g;/*codigo tomado de la pagina https://regexr.com/ menu community patterns para validar la contraseña*/
    if(regExp.test(inputEmail.value) == true){
        inputEmail.style.border = '1px solid hsl(0, 36%, 70%)';
        inputEmail.style.backgroundImage = 'url("")';
        error.innerHTML = '';
    }else{
        event.preventDefault();
        inputEmail.style.border = '1px solid red';
        inputEmail.style.backgroundImage = 'url("./images/icon-error.svg")';
        error.innerHTML = 'Please privide a valid email';
    }
});