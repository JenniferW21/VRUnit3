let maze = [
"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
"x----ccx---x-----Tcc-------x-----------x",
"x----ccx---x-----Tcc-------x----T------x",
"xxxxxxxx---xxx---xxxxxxx---x----T------x",
"x----------x---------------x-----------x",
"x----------x---------------x-----------x",
"x---xxxx---x--xxxxxxxxxxxxxx---xxxxx---x",
"x----------x-------------------x-------x",
"x----------x-------------------x-------x",
"xxxxx---xxxxxxxxx---xxxxxxxx---xcccT---x",
"x-------------------xccccccx---xcccT---x",
"x-------------------x------x---xcccT---x",
"x---xxxxxxxxxxxxxxxxx------x---xxxxx---x",
"x--------------------------x-----------x",
"x---xxxxx--xxxxxxxxxxxxxxxxxxxxxxxxx---x",
"x-------x------------------------------x",
"x-------x------------------------------x",
"x---T---x---xxxxxxxxxxxxxxxxxxxxxxx----x",
"x---T---x---x---------------------x----x",
"x---T---x---x--cccccccccccccccc---x----x",
"xxxxxxxxx---x--cccccccccccccccc---x----x",
"x-----------x---------------------x----x",
"x-----------xxxxxxxxxxxxxxxxxxx---x----x",
"x--------------------------------------x",
"x---xxxxxxxxxxxx---xxxxxxxxxxxxxxxxx---x",
"x--------------x---x---------------x---x",
"x-------x------x-------------------x---x",
"x---x---x------x---x---------------x--cx",
"x---x---xxxxxxxx---xxxxxxxxxxxxx---x--cx",
"x------------------------------x---x--cx",
"x------------------------------x---x--cx",
"x---xxxxxxxxxxxxxxxxxxxxxxxxxxxx---x---x",
"x--------------------------------------x",
"x--------------------------------------x",
"x---xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
];


let scene, coins=[];

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  camera = document.querySelector("a-camera");

  
  for(let r = 0; r < maze.length; r++){

    let row = maze[r];
    let cols = row.split("");
    for(let c = 0; c < cols.length; c++){
      if(cols[c] == "x"){
        new Block(c,1,r)
      }
      else if(cols[c] == "T"){
        new Tree(c,1,r);
      }
      else if(cols[c]=="c"){
        let C = new Coin(c,1,r)
        coins.push(C);
      }
    }

  }


   window.onclick = ()=>{
    dart = new Dart();
  } 
  setTimeout(loop,100);


})

function loop(){
    for(let block of blocks){
        if(dart && distance(block.obj,dart.obj) < 1){
            door.shot = true;
        }
        door.shrink();
    }

    if(dart){
        dart.fly();
    }

    window.requestAnimationFrame(loop);
}
for(let coin of coins){
    coin.float();
    coin.spin();
}

window.requestAnimationFrame(loop);
