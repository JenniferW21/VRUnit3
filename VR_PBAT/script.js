let maze = [
"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx---xxxxx",
"x----ccx---x------cc-------x---T-------x",
"x----ccx---x-----Tcc-------x---T-------x",
"x----ccx---x------cc-------x---T-------x",
"xdddxxxx---xxx---xxxxxxx---x-----------x",
"x----------x---------------x-----------x",
"x----------x---------------x-----------x",
"x----------x---------------x-----------x",
"xxxxxxx----x--xxxxxxxxxxxxxx---xxxxx-T-x",
"x----------x---------------------------x",
"x----------x---------------x-----------x",
"x----------x---------------x-----------x",
"xxxxx---xxxxxxxxx---xxxxxxxx---xcccTxxxx",
"x-------------------xccccccx---xcccT---x",
"x-------------------x------x---ccccx---x",
"x---xxxxxxxxxxxxxxxxx------x---xxxxx---x",
"x--------------------------x-----------x",
"x--------------------------x-----------x",
"x--------------------------x-----------x",
"xxxxxxxxx---xxx-T-xxxxxxxxxxxxxxxxxx---x",
"x-------x------------------------------x",
"x-------x------------------------------x",
"x-------x------------------------------x",
"x---T---x---xxxxxxxxxxxxxxxxxxxxxxxx---x",
"x---T---x---x----------------------x---x",
"x---T---x---x--cccccccccccccccc----x---x",
"x---xxxxx---x--cccccccccccccccc----x---x",
"x-------x---x----------------------x---x",
"x-------x---xxxxxxxxxxxxxxxxxxxx---x---x",
"x----------------------------------x---x",
"x----------------------------------x---x",
"x----------------------------------x---x",
"x---xxxxxxxxx--x---xxxxxxxxxxxxxxxxxdddx",
"x--------------x-------------------xcccx",
"x--------------x-------------------xcccx",
"x--------------x-------------------xcccx",
"x---xTTTxxxxxxxx---xxxxxxxxxxxxx---xcccx",
"x------------------------------x---xcccx",
"x------------------------------x---xcccx",
"x-c----------------------------x---xcccx",
"x-c-xxxxxxxxxxxTTTxxxxxxxxxxxxxx---xdddx",
"x-c------------------------------------x",
"x-c------------------------------------x",
"x-c------------------------------------x",
"xdddxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
];

let scene, camera, coins=[], doors =[], dart;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  camera =document.querySelector("a-camera")

  window.onclick = ()=>{
    dart = new Dart();
  } 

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
        coins.push(new Coin(c,1,r));
      }
      else if(cols[c] == "d"){
        doors.push(new Door(c,1,r))
      }
    }

  }

  setTimeout(loop,100);
})

function loop(){
  for(coin of coins){
    if(distance(coin.obj, camera) < 1){
      coin.collide = true;
    }
    coin.float();
    coin.spin();
    coin.shrink();
  }

  for(let door of doors){
      if(dart && distance(door.obj,dart.obj) < 2){
          door.shot = true;
      }
      door.open();
  }

  if(dart){
    dart.fly();
  }
  
  window.requestAnimationFrame(loop);
}

function distance(obj1,obj2){
  let x1 = obj1.object3D.position.x;
  let y1 = obj1.object3D.position.y;
  let z1 = obj1.object3D.position.z;
  let x2 = obj2.object3D.position.x;
  let y2 = obj2.object3D.position.y;
  let z2 = obj2.object3D.position.z;

  let d = Math.sqrt(Math.pow(x1-x2,2) + Math.pow(y1-y2,2) + Math.pow(z1-z2,2));
  return d;
}