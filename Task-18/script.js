const msg = document.getElementById('greeting')
const nam = document.getElementById('name')

function greeting(){
   msg.textContent = "Hello, " + nam.value + "! Welcome 🎉"; 
   msg.style.color = "red"

}
