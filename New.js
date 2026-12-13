const cells=document.querySelector('.box');
const replay=document.getElementById("replay");
const turns=document.getElementById("Turn");
const alrt=document.getElementById("alert");
const msg=document.querySelector('.msg')
const single=document.getElementById("single")
const multi=document.getElementById("multi")
let val=1;
let p 
let mode

//local storage 

let x=[]
let y=[]
let lx
let l2

  
const WinningCombos=[[0,4,8],[1,4,7],[0,3,6],[2,5,8],[0,1,2],[3,4,5],[6,7,8],[2,4,6]]

//giving eventlistener for each functions
cells.addEventListener('click',put);

//cells.addEventListener('click',turn);
replay.addEventListener('click',repl);

//function is starting here!

multi.addEventListener('click',change)
function change() {
  localStorage.setItem("mode",2)
}

//for putting 'X' or 'O'
function put(e) {
  clicked=e.target;
  if(clicked.textContent=="") {
     if(val==1){
          x.push(parseInt(clicked.dataset.index));
          clicked.textContent="X";
          x.sort(); 
          val=0;
          turns.textContent="O";
          lx=x.length;
       console.log(lx)
         setTimeout(checkx,200)
       if(mode=="1") {setTimeout(comp,300)}
         
         
     }
   else if(val="0") {
               y.push(parseInt(clicked.dataset.index));
               clicked.textContent="O"
               y.sort();     
               val=1;
               turns.textContent="X";
               clicked.style.pointerEvents="none";
               l2=y.length;
               console.log(l2)
              setTimeout(checky,200);
                
              
           
     }
   
}}


function comp() {
  
          r=Math.floor((Math.random()*9));
          move=document.querySelector(`[data-index="${r}"]`);
          if(move.textContent==""){
            move.click()
            
          }
          else if(lx+l2!=9) {
            comp()
          }
}
   



//Check whether 0 won  
  function checky(){
   for(i=0;i<WinningCombos.length;i++) {       
    if(y.includes(WinningCombos[i][0]) &&
       y.includes(WinningCombos[i][1])&&
       y.includes(WinningCombos[i][2])) {
       alrt.style.display="block";
       alrt.style.opacity=0.8549019607843137;
       msg.textContent="0 WON!!"
      
       p=1
      
       }}
       draw()
   }
    
    
     
    
  
  

//Check whether X won 
  function checkx(){
   for(i=0;i<WinningCombos.length;i++) {       
    if(x.includes(WinningCombos[i][0]) &&
       x.includes(WinningCombos[i][1])&&
       x.includes(WinningCombos[i][2])) {
      
       alrt.style.display="block";
       alrt.style.opacity=0.8549019607843137;
       msg.textContent="X WON!!";
        p=1;
      
       }}
      draw()
  }
     
function draw() {
if(lx+l2==9 && p!=1)  {
      alrt.style.display="block";
      alrt.style.opacity=0.8549019607843137;
      msg.textContent="Match draw!!";
      
     }}
  
  function gameOver() {
    if(p=1) {
      cells.style.pointerEvents="none"
    }
  }


  

  
  //To replay the game
  function repl() {
  location.reload()
   }
  
