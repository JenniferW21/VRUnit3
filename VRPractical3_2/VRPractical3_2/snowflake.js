class Snowflake{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = z;
    this.dy = 0.04;
    this.flag=true;

    this.obj = document.createElement("a-sphere");
    this.obj.setAttribute("interact", "");
    this.obj.setAttribute("position",{x:x,y:y,z:z});
    this.obj.setAttribute("radius",0.3);

    scene.append(this.obj);

    

    this.obj.addEventListener("mouseenter",()=>{
      this.flag = false;
    })
    this.obj.addEventListener("mouseleave",()=>{
      this.flag = true;
    })

  }


  fall(){
    if(this.y < 0){
      this.y = 6;
    }
    if(this.flag){
      this.y -= this.dy;
      this.obj.setAttribute("position",{x: this.x, y:this.y, z:this.z});
    }
  }
}