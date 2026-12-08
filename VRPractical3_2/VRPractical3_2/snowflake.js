class Snowflake{
  constructor(x,y,z){
    this.flag=true;
    this.obj = document.createElement("a-sphere");
    this.obj.setAttribute("position",{x:x,y:y,z:z});
    this.obj.setAttribute("radius",0.4);

    scene.append(this.obj);

    this.y=y;
    this.dy=0.04;

    this.obj.addEventListener("mouseenter",()=>{
      this.flag = false;
    })
    this.obj.addEventListener("mouseleave",()=>{
      this.flag = true;
    })

  }


  fall(){
    if(this.y<0){
      this.y=6;
    }
    if(this.flag){
      this.y -= this.dy;
      this.obj.setAttribute("position",{x:0, y:this.y, z:0});
    }
  }
}