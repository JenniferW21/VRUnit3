class Door{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = y;
    
    this.obj = document.createElement("a-box");
    this.obj.setAttribute("color","cyan");
    this.obj.setAttribute("src","#brick");
    this.obj.setAttribute("height","4");
    this.obj.setAttribute("position",{x:x,y:y,z:z});
    scene.append(this.obj);

  }
  open(){
  if( this.shot ){
    this.s += this.ds;
    this.obj.setAttribute("scale",{x:this.s,y:this.s,z:this.s});
    }
  }
}