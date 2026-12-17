class Tree{
  constructor(x,y,z){
    this.x = x;
    this.y = y;
    this.z = z;

    this.obj = document.createElement("a-entity");
    this.obj.setAttribute("position",{x:x,y:y,z:z});

    let trunk=document.createElement("a-cylinder");
      trunk.setAttribute("color","#8B4513");
      trunk.setAttribute("radius",0.4);
      trunk.setAttribute("height",1.5);
      trunk.setAttribute("position","0 -0.5 0");
      this.obj.append(trunk);

    let leaf=document.createElement("a-cone");
      leaf.setAttribute("color","green");
      leaf.setAttribute("radius-bottom",0.8);
      leaf.setAttribute("position","0 1 0");
      leaf.setAttribute("height",2);
      this.obj.append(leaf);

    let leaf2=document.createElement("a-cone");
      leaf2.setAttribute("color","green");
      leaf2.setAttribute("radius-bottom",0.6);
      leaf2.setAttribute("height",0.4);
      leaf2.setAttribute("position","0 2 0");
      leaf2.setAttribute("height",2);
      this.obj.append(leaf2);


    scene.append(this.obj);

  }
}