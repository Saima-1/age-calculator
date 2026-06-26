
function age(){
    let now = new Date();
    let birth = new Date(document.getElementById("birthday").value);

    let age = now.getFullYear() - birth.getFullYear() ;
    let monthdiff = now.getMonth() - birth.getMonth();
    let date = now.getDate() - birth.getDate();
   if(monthdiff<0 || monthdiff===0 && now.getDate() < birth.getDate()){
    age--;
    
   }
   if(date< 0){
    monthdiff--;
    date+=30
   }
   if(monthdiff < 0){
    age--;
    monthdiff +=12
   }

    
    let result = document.getElementById("result").textContent='you are '+age +' years , '+ monthdiff +" months and "+date + ' days old 🎉';
    
}