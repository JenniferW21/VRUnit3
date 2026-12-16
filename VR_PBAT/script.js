let maze = [
"xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx---xxxxx",
"x----ccx---x-----Tcc-------x-----------x",
"x----ccx---x-----Tcc-------x-----------x",
"x----ccx---x-----Tcc-------x----T------x",
"xdddxxxx---xxx---xxxxxxx---x----T------x",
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
"x---xxxxxxxxxxxxxxxxxxxxxxxxxxxx---xdddx",
"x--------------------------------------x",
"x--------------------------------------x",
"x---xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
];

let scene, camera, coins=[], doors =[], dart;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");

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
        let coin = new Coin(c,1,r)
        coins.push(coin);
      }
      // else if(cols[c] == "d"){
      //   let door = new Door(c,1,r);
      //   doors.push(door)
      // }
    }

  }

  // window.onclick = ()=>{
  //   dart = new Dart();
  // } 

  setTimeout(loop,100);
})

function loop(){
  for(coin of coins){
    if(distance(coin.obj, camera) < 1.7){
      coin.shrink = true;
    }
    coin.float();
    coin.spin();
  }

  for(let door of doors){
      if(dart && distance(door.obj,dart.obj) < 1){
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