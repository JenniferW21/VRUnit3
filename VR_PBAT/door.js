class Door{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = y;
    this.a = 0;
    this.da = -1;
    
    this.obj = document.createElement("a-entity");
    this.obj.setAttribute("color","cyan");
    this.obj.setAttribute("src","#brick");
    this.obj.setAttribute("height","4");
    this.obj.setAttribute("position",{x:x,y:y,z:z});
    scene.append(this.obj);

  }
  open(){
  if( this.a >90 ){
    this.a += this.da;
    this.obj.setAttribute("rotation",{x:this.a, y:1, z: 0});
    }
  }
}