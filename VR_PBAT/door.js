class Door{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = z;
    this.a = 0;
    this.da = -2;
    this.shot=false;
    
    this.obj = document.createElement("a-entity");
    this.obj.setAttribute("position",{x:x,y:0,z:z});

    let door = document.createElement("a-box");
      door.setAttribute("src","#brick");
      door.setAttribute("height",3);
      door.setAttribute("depth",0.2);
      door.setAttribute("position","0 1.5 0");
      this.obj.append(door);

      scene.append(this.obj);

  }
  open(){
  if( this.shot && this.a>-90 ){
    this.a += this.da;
    this.obj.setAttribute("rotation",{x:this.a, y:0, z: 0});
    }
  }
}