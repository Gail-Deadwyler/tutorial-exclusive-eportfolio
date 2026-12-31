let isModalOpen = false;
let contrastToggle = false;

function toggleContrast() {
  contrastToggle = !contrastToggle;
  if (contrastToggle) {
    document.body.classList += " dark-theme";
  } else {
    document.body.classList.remove("dark-theme");
  }
}

// function contact(event){
//   event.preventDefault();
//   const loading = document.querySelector('.modal__overlay--loading');
//   const success = document.querySelector('.modal__overlay--success');
//   loading.classList += ' modal__overlay--visible'
// console.log('it worked');
// emailjs
// .sendForm(
//   // 'service ID',
//   // 'template ID',
//   event.target,
//   // 'userID'
// ).then(() => {

// loading.classList.remove('modal__overlay--visible');
// success.classList += ' modal__overlay--visible';
//   console.log('this worked')
// }).catch(() => {
//     loading.classList.remove('modal__overlay--visible');
//     alert(
//       'The email service is temporarily unavailable. Please contact me directly on email@email.com'
//     );

//   })

// }

function toggleModal() {
  //toggle modal
  // console.log('toggleModal()');
  if (isModalOpen) {
    isModalOpen = false;
    return document.body.classList.remove("modal--open");
  }
  isModalOpen = true;
  document.body.classList += " modal--open";
}
