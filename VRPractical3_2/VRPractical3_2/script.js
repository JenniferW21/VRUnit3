let rnd = (l,u) => Math.random()*(u-l) + l;
let scene, snowflakes = [ ], snowmen = [ ], trees = [];


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  for(let i = 0; i < 50; i++){
    let s = new Snowman(rnd(-50,50), rnd(-50, 50));
    snowmen.push(s);
  }

  for(let i = 0; i < 200; i++){
    let snowflake = new Snowflake(rnd(-50,50), rnd(12, 15),rnd(-50, 50));
    snowflakes.push(snowflake);
  }

  for(let i = 0; i < 20; i++){
    let tree = new Tree(rnd(-50,50), rnd(-50,50));
    trees.push(tree);
  }

      
  loop();
})

function loop(){
  for(let s of snowmen){
    s.spin();
  }
  for(let snowflake of snowflakes){
    snowflake.fall();
  }

    
  window.requestAnimationFrame(loop);
}