setup_A();

function setup_A() {
  activateButtons(`#TEAM_A`, "ani_canvA", aniA, aniB, aniC, aniD);
  
  // pattern 1: clickable grid that changes colors
  function aniA(parentCanvas) {
    let grid = [];
    let gridSize = 8;
    let cellSize = 40;
    
    // make a grid of cells and add click handlers
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        let cell = document.createElement("div");
        cell.classList.add("TEAM_A_cell");
        cell.style.width = cellSize + "px";
        cell.style.height = cellSize + "px";
        cell.style.left = (i * cellSize + 20) + "px";
        cell.style.top = (j * cellSize + 20) + "px";
        cell.style.backgroundColor = "rgb(100, 150, 200)";
        parentCanvas.appendChild(cell);
        grid.push(cell);
        
        // when you click it, boom random color
        cell.addEventListener("click", () => {
          cell.style.backgroundColor = "rgb(" + Math.random() * 255 + ", " + Math.random() * 255 + ", " + Math.random() * 255 + ")";
        });
      }
    }
  }


  // pattern 2: hover over a box and watch the colors cycle through
  function aniB(parentCanvas) {
    let colors = ["#FF6B6B", "#4ECDC4", "#45B7D1", "#FFA07A", "#98D8C8", "#F7DC6F"];
    let rect = document.createElement("div");
    rect.classList.add("TEAM_A_interactive");
    rect.style.width = "300px";
    rect.style.height = "200px";
    rect.style.backgroundColor = colors[0];
    rect.style.margin = "50px auto";
    parentCanvas.appendChild(rect);
    
    let colorIndex = 0;
    // every hover just goes to the next color
    rect.addEventListener("mouseover", () => {
      colorIndex = (colorIndex + 1) % colors.length;
      rect.style.backgroundColor = colors[colorIndex];
    });
  }
  
  // pattern 3: use arrow keys to move a square around
  function aniC(parentCanvas) {
    let square = document.createElement("div");
    square.classList.add("TEAM_A_square");
    square.style.width = "50px";
    square.style.height = "50px";
    square.style.backgroundColor = "#FF6B6B";
    square.style.position = "absolute";
    square.style.left = "175px";
    square.style.top = "225px";
    parentCanvas.appendChild(square);
    
    let posX = 175;
    let posY = 225;
    let step = 10;
    
    // arrow keys move it around
    windowKeyDownRef = function(e) {
      if (e.key === "ArrowUp") {
        posY -= step;
      } else if (e.key === "ArrowDown") {
        posY += step;
      } else if (e.key === "ArrowLeft") {
        posX -= step;
      } else if (e.key === "ArrowRight") {
        posX += step;
      }
      square.style.left = posX + "px";
      square.style.top = posY + "px";
    };
    
    windowKeyUpRef = function(e) {
      // not needed for this one
    };
    
    window.addEventListener("keydown", windowKeyDownRef);
    window.addEventListener("keyup", windowKeyUpRef);
  }

  // pattern 4: circles spinning around a center point
  function aniD(parentCanvas) {
    let circles = [];
    let numCircles = 5;
    let speed = 1;
    let angles = [];
    
    // create the circles first
    for (let i = 0; i < numCircles; i++) {
      let circle = document.createElement("div");
      circle.classList.add("TEAM_A_circle_anim");
      circle.style.width = "20px";
      circle.style.height = "20px";
      circle.style.borderRadius = "50%";
      circle.style.backgroundColor = `hsl(${i * 72}, 100%, 50%)`;
      circle.style.position = "absolute";
      parentCanvas.appendChild(circle);
      circles.push(circle);
      angles.push(0);
    }
    
    // animate them in a circle
    let animId = setInterval(() => {
      let centerX = 200;
      let centerY = 250;
      let radius = 80;
      
      for (let i = 0; i < circles.length; i++) {
        angles[i] += speed + (i * 0.5);
        let radians = (angles[i] * Math.PI) / 180;
        let x = centerX + radius * Math.cos(radians);
        let y = centerY + radius * Math.sin(radians);
        circles[i].style.left = x + "px";
        circles[i].style.top = y + "px";
      }
    }, 20);
  }
}