const bulbOnbtn = document.getElementById('onBtn')
const bulboffbtn = document.getElementById('offBtn')
const lightBulbpic = document.getElementById('lightBulb')
const statusText = document.getElementById('statusText')

bulboffbtn.addEventListener('click',function(){
    lightBulbpic.src='https://img.freepik.com/premium-vector/lightbulb-illustration_1109882-7027.jpg'
    statusText.innerText = '現在燈是關著的'
    statusText.style.color = 'black'
})
bulbOnbtn.addEventListener('click',function(){
    lightBulbpic.src='https://i.pinimg.com/1200x/25/09/ee/2509ee4fb37e60dd87851d998e5e4dec.jpg'
    statusText.innerText = '燈被打開了'
    statusText.style.color = 'blue'
})