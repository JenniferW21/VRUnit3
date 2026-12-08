let rnd = (l,u) => Math.random()*(u-l) + l;
let scene, snowflakes = [ ], snowmen = [ ];


window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  for(let i = 0; i < 100; i++){
    let s = new Snowman(rnd(-50,50), rnd(-50, 50));
    snowmen.push(s);
  }

  for(let i = 0; i < 100; i++){
    let snowflake = new Snowflake(rnd(-50,50), rnd(5, 10),rnd(-50, 50));
    snowflakes.push(snowflake);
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