class Tree {
  constructor(x, z) {

    this.obj = document.createElement("a-entity");
    let trunk = document.createElement("a-cylinder");
    trunk.setAttribute("radius", 0.8);
    trunk.setAttribute("height", 2);
    trunk.setAttribute("color", "brown");
    this.obj.append(trunk);

    let leaves1 = document.createElement("a-cone");
    leaves1.setAttribute("position", { x: 0, y: 2.5, z: 0 });
    leaves1.setAttribute("radius-bottom", 2.5);
    leaves1.setAttribute("height", 3);
    leaves1.setAttribute("color", "green");
    this.obj.append(leaves1);


    let leaves2 = document.createElement("a-cone");
    leaves2.setAttribute("position", {x:0, y:4, z:0});
    leaves2.setAttribute("radius-bottom", 2);
    leaves2.setAttribute("height", 2.5);
    leaves2.setAttribute("color", "darkgreen");
    this.obj.append(leaves2);

    let leaves3 = document.createElement("a-cone");
    leaves3.setAttribute("position", { x:0, y:5.5, z:0});
    leaves3.setAttribute("radius-bottom", 1.2);
    leaves3.setAttribute("height", 2);
    leaves3.setAttribute("color", "green");
    this.obj.append(leaves3);

    let star = document.createElement("a-sphere");
    star.setAttribute("position", {x: 0, y:6.5, z:0});
    star.setAttribute("radius", 0.3);
    star.setAttribute("color", "gold");
    this.obj.append(star);

    this.obj.setAttribute("position", {x:x,y:0,z:z});
    scene.append(this.obj);
  }
}