const emailID = document.querySelector('.email').value;
// const usrPassword = document.querySelector('.confirm-password').value;
const password = document.querySelector('.confirm-password');
var clickBTN='';


$('i').click((e)=>{
    if(password.value != ''){
        console.log("clicked");
        if(password.type === 'password'){
            
            document.getElementById('show').style.display = 'block'
            password.type = 'text';
            document.getElementById('hide').style.display = 'none'
        }else{
            document.getElementById('show').style.display = 'none'
            password.type = 'password';
            document.getElementById('hide').style.display = 'block'
        }
      }
})

const email = document.querySelector(".email");

$('.login').click((e)=>{
     clickBTN = e.target.innerHTML;
     console.log(clickBTN);
})

function sendMail(){
    var params = {
        action: clickBTN,
        f_name : document.querySelector('.f_name').value,
        email_id : document.querySelector('.email').value,
        usr_password : password.value
    }
        
    emailjs.send("service_yri5595","template_rh3eitb",params).then(function (res){
        alert("Mail Sent! "+res.status);
    })
}







  