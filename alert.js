 document.getElementById('username').value='哈囉'
 document.getElementById('greetBtn').addEventListener('click',function(){
    if(document.getElementById('username').value===''){
        alert('nope')
    }else{
        alert('您輸入的內容是:'+document.getElementById('username').value+'!!')
    }
 })
 document.getElementById('clearAll').addEventListener('click',function(){
    document.getElementById('username').value=''
    })
   