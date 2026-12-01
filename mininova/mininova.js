class ShapeRadial {
  constructor(angle, distance, size, shapeIndex, shapeColor, velIn) {
    this.angle = angle;
    this.distance = distance;
    this.size = size;
    this.shapeIndex = shapeIndex;
    this.shapeColor = shapeColor;
    this.rotation = random([0, PI/2, PI, 3 * (PI/2)]);
    this.lifetime = 0.05;
    this.velIn = velIn;
    this.x = centerX + cos(this.angle) * this.distance - this.size / 2;
    this.y = centerY + sin(this.angle) * this.distance - this.size / 2;
  }
  drawShape() {
    fill(this.shapeColor);
    noStroke();
    allGridFunctionArray[this.shapeIndex](this.x, this.y, this.size, this.size, this.rotation, 0);
  }
  moveShapeCloser() {
    this.lifetime += 0.04;
    this.distance = this.distance - this.velIn / this.lifetime * hidth / 2000;
    this.size = this.size * ((31 * this.size / 32) / this.size);
    this.x = centerX + cos(this.angle) * this.distance - this.size / 2;
    this.y = centerY + sin(this.angle) * this.distance - this.size / 2;
  }
}


class ShapeCartesian {
  constructor(x, y, size, shapeIndex, shapeColorIndex, velIn) {
    this.size = size;
    this.shapeIndex = shapeIndex;
    this.shapeColorIndex = shapeColorIndex;
    this.rotation = random([0, PI/2, PI, 3 * (PI/2)]);
    this.lifetime = 0.05;
    this.velIn = velIn;
    this.vel = this.velIn
    this.x = x;
    this.y = y;
    if (this.y < height / 2 - size / 2) {
      this.directionUp = 1; 
    } else {
      this.directionUp = -1;
    }
  }
  drawShape() {
    if (swapColors) {
      fill(colorScheme.bgColors[this.shapeColorIndex]);
    } else {
      fill(255);
    }
    noStroke();
    if(!full) {
      this.size = this.size - this.size / 2;
    }
    allGridFunctionArray[this.shapeIndex](this.x, this.y, this.size, this.size, this.rotation, 0);
  }
  moveShape() {
    this.lifetime += 0.07;
    this.vel = this.velIn / this.lifetime;
    this.y = this.y + (this.vel * this.directionUp);
  }
}

class WavyCircle {
  constructor(diameterOffset, ampGrowth, ampDistortion, animateSpeed, colorSource, x = 0, y = 0, waves = 11) {
    this.diameterOffset = diameterOffset;
    this.ampGrowth = ampGrowth;
    this.ampDistortion = ampDistortion;
    this.animateSpeed = animateSpeed;
    this.colorSource = colorSource;
    this.x = x;
    this.y = y;
    this.waves = waves;
    this.rotation = 0;
    if (this.colorSource == 0) {
      this.wavyColorIndex = 0;
      this.wavyColor = colorScheme.bgColors[this.wavyColorIndex];
    } else if (this.colorSource == 1){
      this.wavyColorIndex = int(random(0, colorScheme.midColors.length));
      this.wavyColor = colorScheme.midColors[this.wavyColorIndex];
    } else if (this.colorSource == 2) {
      this.wavyColorIndex = int(random(0, colorScheme.bassColors.length));
      this.wavyColor = colorScheme.bassColors[this.wavyColorIndex];
    } else if (this.colorSource == 3) {
      this.wavyColorIndex = int(random(0, colorScheme.highColors.length));
      this.wavyColor = colorScheme.highColors[this.wavyColorIndex];
    } else if (this.colorSource == 4) {
      this.wavyColorIndex = int(random(1, colorScheme.bgColors.length - 1));
      this.wavyColor = colorScheme.bgColors[this.wavyColorIndex];
    }
  }
  drawWavyCircle(currentShapeSize, x = currentCenterX, y = currentCenterY, animationSpeedModify = 1) {
    if (this.colorSource == 0) {
      this.wavyColor = colorScheme.bgColors[this.wavyColorIndex];
    } else if (this.colorSource == 1){
      this.wavyColor = colorScheme.midColors[this.wavyColorIndex];
    } else if (this.colorSource == 2) {
      this.wavyColor = colorScheme.bassColors[this.wavyColorIndex];
    } else if (this.colorSource == 3) {
      this.wavyColor = colorScheme.highColors[this.wavyColorIndex];
    } else if (this.colorSource == 4) {
      this.wavyColor = colorScheme.bgColors[this.wavyColorIndex];
    }
    this.rotation += (this.animateSpeed * animationSpeed * animationSpeedModify) / 60;
    fill(this.wavyColor);
    wavyEllipse(x + this.x, y + this.y, currentShapeSize + this.diameterOffset + mapLevel * this.ampGrowth, this.rotation, 256, this.waves, (currentShapeSize + this.diameterOffset + mapLevel * this.ampGrowth) / 30 + mapLevel * this.ampDistortion);
  }
}

class ColorScheme {
  constructor(mainHue, dark, type) {
    this.mainHue = mainHue;
    this.dark = dark;
    this.type = type;
    this.bassColors = [];
    this.midColors = [];
    this.highColors = [];
    this.bgColors = [];
    this.baseBGSat = 0;
    this.baseBGBright = 0;
    this.baseBright = 0;
    this.baseSat = 0;
    this.textColor = 0;
    this.updateColors(mainHue, dark, type, true);
  }
  
  updateColors(newHue, dark, type, newRandom) {
    this.mainHue = (360 + newHue) % 360;
    this.dark = dark;
    this.type = type;
    this.bassColors = [];
    this.midColors = [];
    this.highColors = [];
    this.bgColors = [];
    if (newRandom) {
      if (this.dark) {
        this.baseBGSat = random(0, 20);
        this.baseBGBright = random(0, 5);
        this.baseBright = 65;
        this.baseSat = max(random(60, 88), random(60, 88));
        this.textColor = color(255);
      } else {
        this.baseBGSat = random(0, 10);
        this.baseBGBright = random(80, 95);
        this.baseBright = 80;
        this.baseSat = max(random(60, 95), random(60, 95));
        this.textColor = color(0);
      }
    }
    if (this.dark) {
        this.bgColors = [color(this.mainHue, this.baseBGSat, this.baseBGBright), color(this.mainHue, this.baseBGSat, this.baseBGBright + 5), color(this.mainHue, this.baseBGSat, this.baseBGBright + 10), color(this.mainHue, this.baseBGSat, this.baseBGBright + 15), color(this.mainHue, this.baseSat - 20, this.baseBright - 20)];
      } else {
        this.bgColors = [color(this.mainHue, this.baseBGSat, this.baseBGBright), color(this.mainHue, this.baseBGSat, this.baseBGBright - 10), color(this.mainHue, this.baseBGSat, this.baseBGBright - 15), color(this.mainHue, this.baseBGSat, this.baseBGBright - 20),  color(this.mainHue, this.baseSat - 20, this.baseBright - 20)];
      }
    if (this.type == 0) {
      //Monochromatic
      for (let i = 1; i < 5; i++) {
        let bassColor = [this.mainHue, this.baseSat, this.baseBright - 8 * i];
        bassColor = setAnalagousDarker(bassColor, 7 * i);
        this.bassColors.push(color(bassColor));
      }
      for (let i = 0; i < 2; i++) {
        let midColor = [this.mainHue, this.baseSat, this.baseBright - 4 * i];
        midColor = setAnalagousDarker(midColor, 4 * i);
        this.midColors.push(color(midColor));
      }
      let mainColor = [this.mainHue, this.baseSat, this.baseBright];
      this.midColors.push(color(mainColor));
      for (let i = 0; i < 2; i++) {
        let midColor = [this.mainHue, this.baseSat, this.baseBright + 4 * i];
        midColor = setAnalagousBrighter(midColor, 4 * i);
        this.midColors.push(color(midColor));
      }
      for (let i = 1; i < 5; i++) {
        let highColor = [this.mainHue, this.baseSat - 3 * i, this.baseBright + 5 * i];
        highColor = setAnalagousBrighter(highColor, 7 * i);
        this.highColors.push(color(highColor));
      }
    } else if (type == 1) {
      //Complimentary
      let oppositeHue = (this.mainHue + 180) % 360
      for (let i = 1; i < 5; i++) {
        let bassColor = [this.mainHue, this.baseSat, this.baseBright - 8 * i];
        bassColor = setAnalagousDarker(bassColor, 3 * i);
        this.bassColors.push(color(bassColor));
      }
      for (let i = 1; i < 5; i++) {
        let bassColor = [oppositeHue, this.baseSat, this.baseBright - 8 * i];
        bassColor = setAnalagousDarker(bassColor, 3 * i);
        this.bassColors.push(color(bassColor));
      }
      for (let i = 0; i < 2; i++) {
        let midColor = [this.mainHue, this.baseSat, this.baseBright - 4 * i];
        midColor = setAnalagousDarker(midColor, 3 * i);
        this.midColors.push(color(midColor));
      }
      let mainColor = [this.mainHue, this.baseSat, this.baseBright];
      this.midColors.push(color(mainColor));
      let mainColorOpposite = [oppositeHue, this.baseSat, this.baseBright];
      this.midColors.push(color(mainColorOpposite))
      for (let i = 0; i < 2; i++) {
        let midColor = [oppositeHue, this.baseSat, this.baseBright + 4 * i];
        midColor = setAnalagousBrighter(midColor, 3 * i);
        this.midColors.push(color(midColor));
      }
      for (let i = 1; i < 5; i++) {
        let highColor = [this.mainHue, this.baseSat - 3 * i, this.baseBright + 5 * i];
        highColor = setAnalagousBrighter(highColor, 3 * i);
        this.highColors.push(color(highColor));
      }
      for (let i = 1; i < 5; i++) {
        let highColor = [oppositeHue, this.baseSat - 3 * i, this.baseBright + 5 * i];
        highColor = setAnalagousBrighter(highColor, 3 * i);
        this.highColors.push(color(highColor));
      }
    } else if (type == 2) {
      //Tertiary
      let secondHue = (this.mainHue + 120) % 360;
      let thirdHue = (this.mainHue + 240) % 360;
      for (let i = 1; i < 3; i++) {
        let bassColor = [this.mainHue, this.baseSat, this.baseBright - 11 * i];
        bassColor = setAnalagousDarker(bassColor, 3 * i);
        this.bassColors.push(color(bassColor));
      }
      for (let i = 1; i < 3; i++) {
        let bassColor = [secondHue, this.baseSat, this.baseBright - 11 * i];
        bassColor = setAnalagousDarker(bassColor, 3 * i);
        this.bassColors.push(color(bassColor));
      }
      for (let i = 1; i < 3; i++) {
        let bassColor = [thirdHue, this.baseSat, this.baseBright - 11 * i];
        bassColor = setAnalagousDarker(bassColor, 3 * i);
        this.bassColors.push(color(bassColor));
      }
      let mainColor = [this.mainHue, this.baseSat, this.baseBright];
      this.midColors.push(color(mainColor));
      mainColor = [this.mainHue, this.baseSat, this.baseBright - 6];
      mainColor = setAnalagousDarker(mainColor, 3)
      this.midColors.push(color(mainColor));
      mainColor = [this.mainHue, this.baseSat, this.baseBright + 6];
      mainColor = setAnalagousBrighter(mainColor, 3)
      this.midColors.push(color(mainColor));
      let secondColor = [secondHue, this.baseSat, this.baseBright];
      this.midColors.push(color(secondColor));
      secondColor = [secondHue, this.baseSat, this.baseBright - 6];
      secondColor = setAnalagousDarker(secondColor, 3)
      this.midColors.push(color(secondColor));
      secondColor = [secondHue, this.baseSat, this.baseBright + 6];
      secondColor = setAnalagousBrighter(secondColor, 3)
      this.midColors.push(color(secondColor));
      let thirdColor = [thirdHue, this.baseSat, this.baseBright];
      this.midColors.push(color(thirdColor));
      thirdColor = [thirdHue, this.baseSat, this.baseBright - 6];
      thirdColor = setAnalagousDarker(thirdColor, 3)
      this.midColors.push(color(thirdColor));
      thirdColor = [thirdHue, this.baseSat, this.baseBright + 6];
      thirdColor = setAnalagousBrighter(thirdColor, 3)
      this.midColors.push(color(thirdColor));
      for (let i = 1; i < 3; i++) {
        let highColor = [this.mainHue, this.baseSat - 3 * i, this.baseBright + 7 * i];
        highColor = setAnalagousBrighter(highColor, 3 * i);
        this.highColors.push(color(highColor));
      }
      for (let i = 1; i < 3; i++) {
        let highColor = [secondHue, this.baseSat - 3 * i, this.baseBright + 7 * i];
        highColor = setAnalagousBrighter(highColor, 3 * i);
        this.highColors.push(color(highColor));
      }
      for (let i = 1; i < 3; i++) {
        let highColor = [thirdHue, this.baseSat - 3 * i, this.baseBright + 7 * i];
        highColor = setAnalagousBrighter(highColor, 3 * i);
        this.highColors.push(color(highColor));
      }
    } else {
      //Analagous
    }
  }
  shiftHuePositive(add) {
    this.updateColors((360 + this.mainHue + add) % 360, this.dark, this.type, false);
  }
}

class SwapColorScheme {
  constructor(mainHue, dark, type) {
    this.mainHue = mainHue;
    this.dark = dark;
    this.type = type;
    this.bassColors = [];
    this.midColors = [];
    this.highColors = [];
    this.bgColors = [];
    this.baseBGSat = 0;
    this.baseBGBright = 0;
    this.baseBright = 0;
    this.baseSat = 0;
    this.textColor = 0;
    this.updateColors(mainHue, dark, type, true);
  }
  
  updateColors(newHue, dark, type, newRandom) {
    this.mainHue = (360 + newHue) % 360;
    this.dark = dark;
    this.type = type;
    this.bassColors = [];
    this.midColors = [];
    this.highColors = [];
    this.bgColors = [];
    if (newRandom) {
      if (this.dark) {
        this.baseBGSat = random(0, 20);
        this.baseBGBright = random(0, 5);
        this.baseBright = 65;
        this.baseSat = max(random(60, 88), random(60, 88));
        this.textColor = color(255);
      } else {
        this.baseBGSat = random(0, 10);
        this.baseBGBright = random(80, 95);
        this.baseBright = 80;
        this.baseSat = max(random(60, 95), random(60, 95));
        this.textColor = color(0);
      }
    }
    let multiplier = -1;
    if (this.dark) {
      multiplier = 1;
    }
    if (this.type == 0) {
      //MONOCHROME
      for (let i = 1; i < 5; i++) {
        let bassColor = [this.mainHue, this.baseBGSat, this.baseBGBright - 5 * i * multiplier];
        this.bassColors.push(color(bassColor));
      }
      for (let i = 0; i < 5; i++) {
        let midColor = [this.mainHue, this.baseBGSat, this.baseBGBright - 3 * i * multiplier];
        this.midColors.push(color(midColor));
      }
      for (let i = 1; i < 5; i++) {
        let highColor = [this.mainHue, this.baseBGSat, this.baseBright + 2 * i * multiplier];
        this.highColors.push(color(highColor));
      }
    } else if (this.type == 1) {
      //COMPLIMENTARY
      let oppositeHue = (this.mainHue + 180) % 360
      for (let i = 1; i < 5; i++) {
        let bassColor = [this.mainHue, this.baseBGSat, this.baseBGBright - 5 * i * multiplier];
        this.bassColors.push(color(bassColor));
      }
      for (let i = 1; i < 5; i++) {
        let bassColor = [oppositeHue, this.baseBGSat, this.baseBGBright - 5 * i * multiplier];
        this.bassColors.push(color(bassColor));
      }
      for (let i = 0; i < 3; i++) {
        let midColor = [this.mainHue, this.baseBGSat, this.baseBGBright - 3 * i * multiplier];
        this.midColors.push(color(midColor));
      }
      for (let i = 0; i < 3; i++) {
        let midColor = [oppositeHue, this.baseBGSat, this.baseBGBright - 3 * i * multiplier];
        this.midColors.push(color(midColor));
      }
      for (let i = 1; i < 5; i++) {
        let highColor = [this.mainHue, this.baseBGSat, this.baseBGBright + 2 * i * multiplier];
        this.highColors.push(color(highColor));
      }
      for (let i = 1; i < 5; i++) {
        let highColor = [oppositeHue, this.baseBGSat, this.baseBGBright + 2 * i * multiplier];
        this.highColors.push(color(highColor));
      }
    } else if (this.type == 2) {
      //TERTIARY
      let secondHue = (this.mainHue + 120) % 360;
      let thirdHue = (this.mainHue + 240) % 360;
      for (let i = 1; i < 3; i++) {
        let bassColor = [this.mainHue, this.baseBGSat, this.baseBGBright - 8 * i * multiplier];
        this.bassColors.push(color(bassColor));
      }
      for (let i = 1; i < 3; i++) {
        let bassColor = [secondHue, this.baseBGSat, this.baseBGBright - 8 * i * multiplier];
        this.bassColors.push(color(bassColor));
      }
      for (let i = 1; i < 3; i++) {
        let bassColor = [thirdHue, this.baseBGSat, this.baseBGBright - 8 * i * multiplier];
        this.bassColors.push(color(bassColor));
      }
      let mainColor = [this.mainHue, this.baseBGSat, this.baseBGBright];
      this.midColors.push(color(mainColor));
      mainColor = [this.mainHue, this.baseBGSat, this.baseBGBright - 3 * multiplier];
      this.midColors.push(color(mainColor));
      mainColor = [this.mainHue, this.baseBGSat, this.baseBGBright - 6 * multiplier];
      this.midColors.push(color(mainColor));
      let secondColor = [secondHue, this.baseBGSat, this.baseBGBright];
      this.midColors.push(color(secondColor));
      secondColor = [secondHue, this.baseBGSat, this.baseBGBright - 3 * multiplier];
      this.midColors.push(color(secondColor));
      secondColor = [secondHue, this.baseBGSat, this.baseBGBright - 6 * multiplier];
      this.midColors.push(color(secondColor));
      let thirdColor = [thirdHue, this.baseBGSat, this.baseBGBright];
      this.midColors.push(color(thirdColor));
      thirdColor = [thirdHue, this.baseBGSat, this.baseBGBright - 3 * multiplier];
      this.midColors.push(color(thirdColor));
      thirdColor = [thirdHue, this.baseBGSat, this.baseBGBright - 6 * multiplier];
      this.midColors.push(color(thirdColor));
      for (let i = 1; i < 3; i++) {
        let highColor = [this.mainHue, this.baseBGSat, this.baseBGBright + 1 * i * multiplier];
        this.highColors.push(color(highColor));
      }
      for (let i = 1; i < 3; i++) {
        let highColor = [secondHue, this.baseBGSat, this.baseBGBright + 1 * i * multiplier];
        this.highColors.push(color(highColor));
      }
      for (let i = 1; i < 3; i++) {
        let highColor = [thirdHue, this.baseBGSat, this.baseBGBright + 1 * i * multiplier];
        this.highColors.push(color(highColor));
      }
    }
    if (this.type == 0) {
      //Monochromatic
      let bassColor = [this.mainHue, this.baseSat, this.baseBright - 16];
      bassColor = setAnalagousDarker(bassColor, 16);
      this.bgColors.push(color(bassColor));
      let midColor = [this.mainHue, this.baseSat, this.baseBright - 8];
      midColor = setAnalagousDarker(midColor, 8);
      this.bgColors.push(color(midColor));
      let mainColor = [this.mainHue, this.baseSat, this.baseBright];
      this.bgColors.push(color(mainColor));
      let highColor = [this.mainHue, this.baseSat - 6, this.baseBright + 10];
      highColor = setAnalagousBrighter(highColor, 10);
      this.bgColors.push(color(highColor));
      this.bgColors.push(color(midColor));
    } else if (type == 1) {
      //Complimentary
      let oppositeHue = (this.mainHue + 180) % 360
      let bassColor = [this.mainHue, this.baseSat, this.baseBright - 16];
      bassColor = setAnalagousDarker(bassColor, 16);
      this.bgColors.push(color(bassColor));
      let midColor = [this.mainHue, this.baseSat, this.baseBright];
      this.bgColors.push(color(midColor));
      let mainColor = [oppositeHue, this.baseSat, this.baseBright];
      this.bgColors.push(color(mainColor));
      let highColor = [oppositeHue, this.baseSat - 6, this.baseBright + 10];
      highColor = setAnalagousBrighter(highColor, 10);
      this.bgColors.push(color(highColor));
      this.bgColors.push(color(midColor));
    } else if (type == 2) {
      //Tertiary
      let secondHue = (this.mainHue + 120) % 360;
      let thirdHue = (this.mainHue + 240) % 360;
      let bassColor = [this.mainHue, this.baseSat, this.baseBright - 16];
      bassColor = setAnalagousDarker(bassColor, 16);
      this.bgColors.push(color(bassColor));
      let midColor = [this.mainHue, this.baseSat, this.baseBright];
      this.bgColors.push(color(midColor));
      let mainColor = [secondHue, this.baseSat, this.baseBright];
      this.bgColors.push(color(mainColor));
      let highColor = [thirdHue, this.baseSat, this.baseBright];
      this.bgColors.push(color(highColor));
      this.bgColors.push(color(midColor));
    } else {
      //Analagous
    }
  }
  shiftHuePositive(add) {
    this.updateColors((360 + this.mainHue + add) % 360, this.dark, this.type, false);
  }
}

function preload() {
  digitalDisco = loadFont("DigitalDisco.ttf");
  song = loadSound("song.mp3");
}

function windowResized() {
  windowSizeX = container.clientWidth;
  windowSizeY = container.clientHeight;
  resizeCanvas(windowSizeX, windowSizeY);
  runSizeCalcs();
}

function runSizeCalcs() {
  hidth = (width + height) / 2;
  centerX = width / 2;
  centerY = height / 2;
  realCenterX = width / 2;
  realCenterY = height / 2;
  prevCenterX = width / 2;
  prevCenterY = height / 2;
  currentCenterX = width / 2;
  currentCenterY = height / 2;
  nextCenterX = width / 2;
  nextCenterY = height / 2;
  fakeHeight = height;
  fakeRealHeight = height;
  lyricPosY = height;
  lyricHeight = height / 3;
  currentCenterYStart = currentCenterY;
  smallStroke = hidth / 512;
  medStroke = hidth / 256;
  bigStroke = hidth / 64;
  fontSize = lyricHeight - height / 20;
  maxCharacters = max(width / (lyricHeight / 2) - 1, 1);
  quarterX = width / 4;
  threeQuarterX = 3 * width / 4
  textCurrentX = random(quarterX, threeQuarterX);
  maxShapeSizeFull = max(width, height) * 3.5;
}


function setup() {
  container = document.getElementById("p5-container");
  const canvas = createCanvas(container.clientWidth, container.clientHeight);
  canvas.parent(container);
  canvas.elt.addEventListener("mouseenter", () => {
    window.addEventListener("keydown", preventSpacescrollApp);
  });

  canvas.elt.addEventListener("mouseleave", () => {
    window.removeEventListener("keydown", preventSpacescrollApp);
  });
  const project = document.getElementById("project");
  const fullscreenButton = document.getElementById("fullscreenButton");

  fullscreenButton.addEventListener("click", () => {
    if (!document.fullscreenElement) {
        container.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
  });
  document.addEventListener("fullscreenchange", () => {
    if (document.fullscreenElement) {
        resizeCanvas(window.innerWidth, window.innerHeight);
        runSizeCalcs();
    } else {
        resizeCanvas(
            project.clientWidth,
            project.clientHeight
        );
        runSizeCalcs();
    }
});
  windowResized();
  colorMode(HSB);
  textAlign(CENTER);
  micStarted = false;
  hidth = (width + height) / 2;
  centerX = width / 2;
  centerY = height / 2;
  realCenterX = width / 2;
  realCenterY = height / 2;
  prevCenterX = width / 2;
  prevCenterY = height / 2;
  currentCenterX = width / 2;
  currentCenterY = height / 2;
  nextCenterX = width / 2;
  nextCenterY = height / 2;
  fakeHeight = height;
  fakeRealHeight = height;
  fake0 = 0;
  moveCenterTimer = 0;
  moveCenterTimerMax = 60;
  fullTransitionTimerIn = 0;
  fullTransitionTimerInMax = 30;
  fullTransitionTimerOut = 0;
  fullTransitionTimerOutMax = 30;
  full = false;
  defaultShapeSize = 300;
  hueShift = 0.04;
  mainHue = 0;
  bassSensitivity = 0;
  midSensitivity = 0;
  highSensitivity = 0;
  mainHueChange = 0;
  dark = false;
  allGridFunctionArray = [triangleGrid, triCornerGrid, diagGrid, semiCircleGrid, hollowSquareGrid, squareGrid, fullGrid, fullCircleGrid, outlineCircleGrid, twoCircleHalvesGrid, diagGridFull, thinVerticalGrid, thinHorizontalGrid, thickVerticalGrid, thickHorizontalGrid, thinGrid, thickGrid, spikeGrid];
  bassShapes = [4, 6, 7, 8, 9, 10, 16];
  midShapes = [1, 2, 3, 4, 5, 8, 9, 13, 14, 17];
  highShapes = [0, 5, 11, 12, 15, 17];
  bassMidShapes = [4, 6, 7, 8, 9, 10, 16, 1, 2, 3, 4, 5]
  colorSchemeIndex = 1;
  colorScheme = new ColorScheme(170, dark, colorSchemeIndex);
  normalColorScheme = colorScheme;
  swapColorScheme = new SwapColorScheme(170, dark, colorSchemeIndex);
  wavyCircleList = [new WavyCircle(300, 600, 300, 4, 2), new WavyCircle(100, 600, 250, -5, 1), new WavyCircle(0, 600, 200, 4, 0), new WavyCircle(-150, 600, 50, -2, 1)];
  wavyCircleBGList = [];
  generateNewWavyCircleBG();
  shapeList = [];
  shapeCartList = [];
  counter = 0;
  micStarted = false;
  bassHistory = [0, 0];
  midHistory = [0, 0];
  highHistory = [0, 0];
  bigBass = 20;
  medBass = 10;
  smallBass = 5;
  bigMid = 20;
  medMid = 10;
  smallMid = 5;
  bigHigh = 20;
  medHigh = 10;
  smallHigh = 5;
  intense = false;
  intenseMultiplier = 1.5;
  animationSpeed = 1;
  animationSpeedMax = 5;
  backAnimationSpeed = 1;
  backAnimationSpeedMax = 3;
  textInputMode = false;
  inputString = "";
  textArray = [];
  textArrayIndex = 0;
  shapeSpawnTimer = 0;
  shapeSpawnTimerMax = 5;
  lyricPosY = height;
  lyricTimer = 0;
  lyricTimerMax = 20;
  lyricTimerMin = -20;
  lyricHeight = height / 3;
  lyricTop = true;
  lyricShown = false;
  currentCenterYStart = currentCenterY;
  lyricToggleOn = false;
  smallStroke = hidth / 512;
  medStroke = hidth / 256;
  bigStroke = hidth / 64;
  fontSize = lyricHeight - height / 20;
  maxCharacters = max(width / (lyricHeight / 2) - 1, 1);
  quarterX = width / 4;
  threeQuarterX = 3 * width / 4
  textCurrentX = random(quarterX, threeQuarterX);
  surgeSpeedMax = 20;
  swapColors = false;
  lyricFillIndex = int(random(0, colorScheme.midColors.length));
  textFillIndex = int(random(0, colorScheme.bgColors.length));
  intenseLevel = 0.5;
  gravity = false;
  accX = 0;
  accY = 0.5;
  velX = 0;
  velY = 0;
  returnCenterTimer = 0;
  returnCenterTimerMax = 30;
  reset = false;
  chaos = false;
  intenseBefore = intense;
  lessChaosInterval = 15;
  chaosInterval = lessChaosInterval;
  soundThreshhold = 0.7;
  soundMax = 1;
  transitionSpeedDefault = 0.2
  transitionSpeed = transitionSpeedDefault;
  currentCenterYEnd = 0.5;
  currentCenterYStart = 0.5;
  maxShapeSizeFull = max(width, height) * 3.5;
  currentSong = song;
  extra0 = ":0"
  if (int(currentSong.duration()) % 60 < 10) {
    extra02 = ":0";
  } else {
    extra02 = ":"
  }
  ampAdd = 0;
}

function mousePressed() {
  if (event.target !== document.querySelector("canvas")) {
        return;
    }
  if (!micStarted) {
    userStartAudio();
    currentSong.play(0, 1, 0.2, 0);
    amplitude = new p5.Amplitude();
    fft = new p5.FFT();
    micStarted = true;
  } else if (moveCenterTimer == 0 && !full && fullTransitionTimerIn == 0 && fullTransitionTimerOut == 0){
    mouseYConstrain = constrain(mouseY, fake0, fakeHeight);
    if (mouseX > centerX - (width / 9) && mouseX < centerX + (width / 9) && mouseYConstrain > centerY - (height / 7) && mouseYConstrain < centerY + (height / 7)) {
      moveCenter(centerX, centerY);
    } else {
      moveCenter(mouseX, mouseYConstrain); 
    }
  }
}

function moveCenter(x, y) {
  nextCenterX = x;
  nextCenterY = y;
  prevCenterX = currentCenterX;
  prevCenterY = currentCenterY;
  moveCenterTimer = moveCenterTimerMax;
}

function updateColorScheme(toggleDark) {
  colorSchemeIndex++;
  if (colorSchemeIndex > 2) {
    colorSchemeIndex = 0;
  }
  if (toggleDark) {
    dark = !dark
  }
  colorScheme.updateColors(colorScheme.mainHue, dark, colorSchemeIndex, true);
  lyricFillIndex = int(random(0, colorScheme.midColors.length));
}

function keyPressed() {
  if (micStarted) {
    if (!textInputMode) {
      if (key.toLowerCase() === "q") {
        if (!full) {
          if (keyIsDown(SHIFT)) {
            updateColorScheme(true);
          } else {
            updateColorScheme(false);
          }
          wavyCircleList = [];
          wavyCircleList = [new WavyCircle(300, 600, 300, 4, 2), new WavyCircle(100, 600, 250, -5, 1), new WavyCircle(0, 600, 200, 4, 0), new WavyCircle(-150, 600, 50, -2, 1)];
        } else {
          let size1 = random(hidth / 2, hidth - hidth / 6);
          let size2 = random(hidth / 2, hidth - hidth / 6);
          shapeCartList = [new ShapeCartesian(random(-width / 8, width / 2 - width / 8) - size1 / 2, random(100, height - 100) - size1 / 2, size1, random(bassMidShapes), int(random(0, colorScheme.bgColors.length)), random(1, 6)), new ShapeCartesian(random(width / 2 + width / 8, width + width / 8) - size2 / 2, random(100, height - 100) - size2 / 2, size2, random(bassMidShapes), int(random(0, colorScheme.bgColors.length)), random(1, 6))];
          wavyCircleList[wavyCircleList.length - 1].wavyColorIndex = int(random(colorScheme.midColors.length));
        }
      }
      if (key === "s") { //down
        mainHueChange -= 5;
      } else if (key === "w") { //up
        mainHueChange += 5;
      } else if (key === "a") { //left
        if (keyIsDown(SHIFT)) {
          hueShift -= 5
        }
        hueShift -= hueShift / 2;
        hueShift = constrain(hueShift, 0, 4);
      } else if (key === "d") { // right
        if (keyIsDown(SHIFT)) {
          hueShift += 5
        }
        hueShift += max(hueShift, 0.05);
        hueShift = constrain(hueShift, 0, 4);
      } else if (key == "z") {
        decreaseSensitivity();
      } else if (key == "x") {
        increaseSensitivity();
      } else if (key == "f") {
        if (fullTransitionTimerIn == 0 && moveCenterTimer == 0) {
          if (full) {
            generateNewWavyCircleBG();
            if (reset) {
              reset = false;
              shapeList = [];
            }
            fullTransitionTimerOut = fullTransitionTimerOutMax;
          } else {
            fullTransitionTimerIn = fullTransitionTimerInMax;
          }
          full = !full;
        }
        if (lyricShown && lyricTimer == 0) {
          lyricToggleOn = false;
          lyricTimer = lyricTimerMin;
          currentCenterYEnd = (currentCenterY - fake0) / fakeRealHeight;
        }
      } else if (key.toLowerCase() == "i") {
        intense = true;
        intenseLevel+= 0.5;
        if (keyIsDown(SHIFT)) {
          intense = false;
          intenseLevel = 0.5;
        }
        print(intense);
        print(intenseLevel);
        if (intense) {
          backAnimationSpeed = backAnimationSpeed;
          fullTransitionTimerInMax = 30;
          fullTransitionTimerOutMax = 30;
          animationSpeed = surgeSpeedMax * (intenseLevel + 1);
          transitionSpeed += (1 - transitionSpeed) * (1 / 10);
        } else {
          backAnimationSpeed = 1;
          fullTransitionTimerInMax = 40;
          fullTransitionTimerOutMax = 40;
          animationSpeed = surgeSpeedMax;
          transitionSpeed = transitionSpeedDefault;
        }
      } else if (key == "p") {
        textInputMode = true;
        inputString = "";
        textArray = [];
        textArrayIndex = 0;
        if (lyricShown && lyricTimer == 0) {
          lyricToggleOn = false;
          lyricTimer = lyricTimerMin;
        }
      } else if (key.toLowerCase() == "v") {
        shapeSpawnTimer += shapeSpawnTimerMax;
        if (keyIsDown(SHIFT)) {
          shapeSpawnTimer += shapeSpawnTimerMax * 2;
        }
      } else if (keyCode === ENTER) {
          if (keyIsDown(SHIFT)) {
            if (lyricShown && lyricTimer == 0) {
              lyricToggleOn = false;
              lyricTimer = lyricTimerMin;
              currentCenterYEnd = (currentCenterY - fake0) / fakeRealHeight;
            }
        } else {
          if (!lyricShown && textArray.length > 0) {
            currentCenterYStart = currentCenterY / height;
            lyricShown = true;
            lyricToggleOn = true;
            lyricTop = !lyricTop;
            lyricTimer = lyricTimerMax;
            textArrayIndex = 0;
            fake0 = 0;
            fakeHeight = height;
          } else {
            textCurrentX = random(quarterX, threeQuarterX);
            lyricFillIndex = int(random(0, colorScheme.midColors.length));
            textFillIndex = int(random(0, colorScheme.bgColors.length));
            if (textArrayIndex < textArray.length - 1) {
              textArrayIndex++;
            } else {
              textArrayIndex = 0;
              lyricTimer = 0;
            }
          }
        }
        if (full) {
          lyricShown = false;
        }
      } else if (key.toLowerCase() == "c") {
        animationSpeed += surgeSpeedMax;
        if (keyIsDown(SHIFT)) {
          animationSpeed += surgeSpeedMax * 2;
        }
      } else if (key == "e") {
        swapColors = !swapColors;
        if (swapColors) {
          swapColorScheme.updateColors(colorScheme.mainHue, dark, colorSchemeIndex, true);
          colorScheme = swapColorScheme;
        } else {
          normalColorScheme.updateColors(colorScheme.mainHue, dark, colorSchemeIndex, true);
          colorScheme = normalColorScheme;
        }
      } else if (key.toLowerCase() == "g") {
        if (keyIsDown(SHIFT)) {
          if (gravity) {
            gravity = false;
            returnCenterTimer = returnCenterTimerMax;
          } else {
            gravity = true;
            velY = -40;
            velX = random([-40, 40]);
            accX = 0;
            accY = 0.5;
          } 
        } else {
          if (!gravity) {gravity = true;
            velY = -10;
            velX = random([-10, 10]);
            accX = 0;
            accY = 0.5;
          } else {
            if (accY > 0) {
              accX = -0.5;
              accY = 0;
            } else if (accX < 0) {
              accX = 0;
              accY = -0.5;
            } else if (accY < 0) {
              accX = 0.5;
              accY = 0;
            } else {
              accX = 0;
              accY = 0.5;
            }
          }
        }
      } else if (key.toLowerCase() == "t") {
        if (keyIsDown(SHIFT)) {
          chaos = false;
          chaosInterval = lessChaosInterval;
        } else {
          if (chaos) {
            chaosInterval -= 4;
            if (chaosInterval < 2) {
              chaosInterval = 2;
            }
          } else {
            chaosInterval = lessChaosInterval;
          }
          chaos = true;
        }
        //Surge
        if (random(0, 1) > 0.6) {
          animationSpeed += surgeSpeedMax;
        }
        //ChanceRandomizeColor
        if (random(0, 1) > 0.9) {
          updateColorScheme(random([true, false]));
          wavyCircleList = [];
          wavyCircleList = [new WavyCircle(300, 600, 300, 4, 2), new WavyCircle(100, 600, 250, -5, 1), new WavyCircle(0, 600, 200, 4, 0), new WavyCircle(-150, 600, 50, -2, 1)];
        }
        //ChanceInvert
        if (random(0, 1) > 0.5) {
          swapColors = !swapColors;
          if (swapColors) {
            swapColorScheme.updateColors(colorScheme.mainHue, dark, colorSchemeIndex, true);
            colorScheme = swapColorScheme;
          } else {
            normalColorScheme.updateColors(colorScheme.mainHue, dark, colorSchemeIndex, true);
            colorScheme = normalColorScheme;
          }
        }
        //Chance Spawn Shapes
        if (random(0, 1) < 0.01 * (20 - chaosInterval)) {
          shapeSpawnTimer += shapeSpawnTimerMax;
        }
        //Chance change Main Hue
        if (random(0, 1) > 0.9) {
          colorScheme.updateColors(random(0, 360), dark, colorSchemeIndex, true);
        }
      } else if (key.toLowerCase() == "b") {
        if (keyIsDown(SHIFT)) {
          ampAdd += 0.3;
        }
        ampAdd += 0.2;
      } else if (key.toLowerCase() == "r") {
        if (keyIsDown(SHIFT)) {
          dark = false;
          colorScheme.updateColors(colorScheme.mainHue, dark, colorSchemeIndex, true);
          swapColors = false;
          normalColorScheme.updateColors (colorScheme.mainHue, dark, colorSchemeIndex, true);
          colorScheme = normalColorScheme;
        }
        reset = true;
        intense = false;
        intenseLevel = 0.5
        backAnimationSpeed = 1;
        fullTransitionTimerInMax = 30;
        fullTransitionTimerOutMax = 30;
        animationSpeed = surgeSpeedMax;
        chaos = false;
        chaosInterval = lessChaosInterval;
        hueShift = 0.04;
        bigBass = 20;
        medBass = 10;
        smallBass = 5;
        bigMid = 20;
        medMid = 10;
        smallMid = 5;
        bigHigh = 20;
        medHigh = 10;
        smallHigh = 5;
        if (lyricShown && lyricTimer == 0) {
          lyricToggleOn = false;
          lyricTimer = lyricTimerMin;
        }
        if (fullTransitionTimerIn == 0 && moveCenterTimer == 0) {
          if (full) {
            generateNewWavyCircleBG();
            if (reset) {
              reset = false;
              shapeList = [];
            }
            fullTransitionTimerOut = fullTransitionTimerOutMax;
            currentCenterX = realCenterX;
            currentCenterY = realCenterY;
          }
          full = false;
        }
        gravity = false;
        if (moveCenterTimer == 0 && !full && fullTransitionTimerIn == 0 && fullTransitionTimerOut == 0) {
          moveCenter(realCenterX, realCenterY); 
        }
      }
    } else {
      if (key.length == 1) {
        if (keyIsDown(SHIFT)) {
          inputString += key.toUpperCase();
        } else {
          inputString += key;
        }
      } else if (keyCode === ENTER) {
        //If the key pressed is enter, submit text
        textArray = interpretString(inputString);
        textInputMode = false;
      } else if (keyCode === BACKSPACE) {
        //erases previous letter in the string array
        inputString = inputString.slice(0, -1);
      }
    }
  }
}

function interpretString(inputtedString) {
  let word = ""
  let wordArray = [];
  let inputtedStringLength = inputtedString.length;
  for (let i = 0; i < inputtedStringLength; i++) {
    if (inputtedString[i] == " ") {
      wordArray.push(word);
      word = "";
    } else {
      word += inputtedString[i];
    }
  }
  wordArray.push(word);
  return wordArray;
}

function draw() {
  background(colorScheme.bgColors[0]);
  if (micStarted) {
      // GET MIC INFO
    let level = amplitude.getLevel();
    mapLevel = map(level, 0, soundThreshhold, 0, 1);
    mapLevel += ampAdd;
    if (intense) {
      mapLevel = constrain(mapLevel * intenseMultiplier * intenseLevel, 0, 3);
      mapLevel += ampAdd;
      animationSpeed = lerp(animationSpeed, animationSpeedMax * intenseLevel, 0.2);
    } else {
      animationSpeed = lerp(animationSpeed, 1, 0.1);
    }
    background(colorScheme.bgColors[0]);
    let spectrum = fft.analyze();
    if (frameCount % 1 == 0) {
      colorScheme.shiftHuePositive(mainHueChange + hueShift);
      let bass = fft.getEnergy(70, 200);
      bassHistory.push(bass);
      bassHistory.shift();
      let mid = fft.getEnergy(250, 2500);
      midHistory.push(mid);
      midHistory.shift();
      let high = fft.getEnergy(2500, 20000);
      highHistory.push(high);
      highHistory.shift();
      let bassDifference = bass - bassHistory[0];
      let midDifference = mid - midHistory[0];
      let highDifference = high - highHistory[0];
      if (bassDifference > bigBass) {
        bigBassBeat();
        medBassBeat();
        smallBassBeat();
      } else if (bassDifference > medBass) {
        medBassBeat();
        smallBassBeat();
      } else if (bassDifference > smallBass) {
        smallBassBeat();
      }
      if (midDifference > bigMid) {
        bigMidBeat();
        medMidBeat();
        smallMidBeat();
      } else if (midDifference > medMid) {
        medMidBeat();
        smallMidBeat();
      } else if (midDifference > smallMid) {
        smallMidBeat();
      }
      if (highDifference > bigHigh) {
        bigHighBeat();
        medHighBeat();
        smallHighBeat();
      } else if (highDifference > medHigh) {
        medHighBeat();
        smallHighBeat();
      } else if (highDifference > smallHigh) {
        smallHighBeat();
      }
    }
    if (shapeSpawnTimer > 0) {
      bigBassBeat();
      bigMidBeat();
      bigHighBeat();
      shapeSpawnTimer--;
    }
    // CHANGE HUE FROM CONTROLS
    if (mainHueChange > 1) {
      mainHueChange -= 1;
    } else if (mainHueChange < -1) {
      mainHueChange += 1;
    } else {
      mainHueChange = 0;
    }
    // DECREASE TIMERS
    if (moveCenterTimer > 0) {
      moveCenterTimer--;
    } else {
      if (fullTransitionTimerIn == 0 && fullTransitionTimerOut == 0 && !full) {
        shapeSize = defaultShapeSize;
      }
    }
    if (fullTransitionTimerIn > 0) {
      fullTransitionTimerIn--;
    }
    if (fullTransitionTimerOut > 0) {
      fullTransitionTimerOut--;
    }
    if (returnCenterTimer > 0) {
      returnCenterTimer--
      currentCenterX = lerp(currentCenterX, realCenterX, 0.1);
      currentCenterY = lerp(currentCenterY, realCenterY, 0.1);
    }
    if (ampAdd > 0) {
      ampAdd -= 0.01 + ampAdd * 0.125;
    } else {
      ampAdd = 0;
    }
    // WAVY CIRCLES
    if (fullTransitionTimerIn == 0 && fullTransitionTimerOut == 0 && !full) {
      shapeCartList = [];
      if (moveCenterTimer > int(moveCenterTimerMax / 2)) {
        shapeSize = lerp(shapeSize, maxShapeSizeFull, 0.08);
      } else if (moveCenterTimer < int(moveCenterTimerMax / 2) && moveCenterTimer != 0) {
        shapeSize = lerp(shapeSize, defaultShapeSize, 0.2);
      } else if (moveCenterTimer != 0) {
        currentCenterX = nextCenterX;
        currentCenterY = nextCenterY;
        generateNewWavyCircleBG();  
        if (reset) {
          reset = false;
          shapeList = [];
        }
      }
    } else {
      if (fullTransitionTimerIn > 0) {
        shapeSize = lerp(shapeSize, maxShapeSizeFull, transitionSpeed / 2);
      } else if (fullTransitionTimerOut > 0) {
        let extraSub = 1;
        if (intense) {
          extraSub = 6
        }
        shapeSize = lerp(shapeSize, defaultShapeSize, transitionSpeed) - extraSub;
      }
    }
    if (gravity && fullTransitionTimerIn == 0 && fullTransitionTimerOut == 0 && !full && moveCenterTimer == 0 && lyricTimer == 0) {
      //update currentCenterX and currentCenterY with vel
      velX += accX;
      velY += accY;
      currentCenterX += velX;
      currentCenterY += velY;
      let offsetShapeSize = shapeSize - 150;
      let waveDeep = (offsetShapeSize + mapLevel * 600/*growth*/) / 30 + mapLevel * 300 /*distortion*/
      //0 offset, 600 growth, 200 distortion
      //300 offset / 2, 600 growth, 300 distortion
      if (currentCenterX < offsetShapeSize / 2 + waveDeep) {
        velX = -velX;
        currentCenterX = offsetShapeSize / 2 + waveDeep;
      }
      if (currentCenterX > width - (offsetShapeSize / 2 + waveDeep)) {
        velX = -velX;
        currentCenterX = width - (offsetShapeSize / 2 + waveDeep);
      }
      if (currentCenterY < fake0 + offsetShapeSize / 2 + waveDeep) {
        velY = -velY;
        currentCenterY = fake0 + offsetShapeSize / 2 + waveDeep;
      }
      if (currentCenterY > fakeHeight - (offsetShapeSize / 2 + waveDeep)) {
        velY = -velY;
        currentCenterY = fakeHeight - (offsetShapeSize / 2 + waveDeep);
      }
    }
    if (chaos) {
      if (frameCount % chaosInterval == 0) {
        //Surge
        if (random(0, 1) > 0.6) {
          animationSpeed += surgeSpeedMax;
        }
        //ChanceInvert
        if (random(0, 1) > 0.5) {
          swapColors = !swapColors;
          if (swapColors) {
            swapColorScheme.updateColors(colorScheme.mainHue, dark, colorSchemeIndex, true);
            colorScheme = swapColorScheme;
          } else {
            normalColorScheme.updateColors(colorScheme.mainHue, dark, colorSchemeIndex, true);
            colorScheme = normalColorScheme;
          }
        }
        //ChanceRandomizeColor
        if (random(0, 1) > 0.9) {
          updateColorScheme(random([true, false]));
          wavyCircleList = [];
          wavyCircleList = [new WavyCircle(300, 600, 300, 4, 2), new WavyCircle(100, 600, 250, -5, 1), new WavyCircle(0, 600, 200, 4, 0), new WavyCircle(-150, 600, 50, -2, 1)];
        }
        //Chance Spawn Shapes
        if (random(0, 1) < 0.02 * (15 - chaosInterval)) {
          shapeSpawnTimer += shapeSpawnTimerMax;
        }
        //Chance change Main Hue
        if (random(0, 1) > 0.9) {
          colorScheme.updateColors(random(0, 360), dark, colorSchemeIndex, true);
        }
      }
    }
    // DRAW BG CIRCLES
    let wavyCircleBGListLength = wavyCircleBGList.length;
    for (let i = 0; i < wavyCircleBGListLength; i++) {
      wavyCircleBGList[i].drawWavyCircle(defaultShapeSize, 0, 0, backAnimationSpeed);
    }
    // DRAW WAVY CIRCLES
    noStroke();
    let wavyCircleListLength = wavyCircleList.length;
    for (let i = 0; i < wavyCircleListLength - 1; i++) {
      wavyCircleList[i].drawWavyCircle(shapeSize + ampAdd * 1000);
    }
    // DRAW SHAPES
    let shapeListLength = shapeList.length;
    for (let i = 0; i < shapeListLength; i++) {
      let currentShape = shapeList[i];
      if (currentShape.size > 2) {
        currentShape.drawShape();
        currentShape.moveShapeCloser();
      }
    }
    //DRAW WAVY CIRCLES IN FRONT
    for (let i = wavyCircleListLength - 1; i < wavyCircleListLength; i++) {
      wavyCircleList[i].drawWavyCircle(shapeSize + ampAdd * 1000);
    }
    // REMOVE OLD SHAPES
    if(shapeList[0] != null) {
      if (shapeList[0].size < 2) {
          shapeList.shift();
      }
    }
    let shapeCartListLength = shapeCartList.length;
    for (let i = 0; i < shapeCartListLength; i++) {
      shapeCartList[i].moveShape();
      shapeCartList[i].drawShape();
    }
    //LYRICS
    if (lyricTimer > 0) {
      lyricTimer--;
      if (lyricTop) {
        fake0 = lerp(fake0, lyricHeight, 0.2);
        lyricPosY = 0;
        currentCenterY = currentCenterYStart * fakeRealHeight + fake0;
      } else {
        fakeHeight = lerp(fakeHeight, height - lyricHeight, 0.2);
        lyricPosY = fakeHeight;
        currentCenterY = currentCenterYStart * fakeHeight + fake0;
      }
      centerY = fake0 + fakeHeight / 2;
      fakeRealHeight = fakeHeight - fake0;
    } else if (lyricTimer < 0) {
      lyricTimer++;
      if (lyricTop) {
        fake0 = lerp(fake0, 0, 0.2);
        lyricPosY = 0;
        currentCenterY = currentCenterYEnd * fakeRealHeight + fake0;
      } else {
        fakeHeight = lerp(fakeHeight, height, 0.2);
        lyricPosY = fakeHeight;
        currentCenterY = currentCenterYEnd * fakeHeight + fake0;
      }
      centerY = fake0 + fakeHeight / 2;
      fakeRealHeight = fakeHeight - fake0;
    } else {
      if (!lyricToggleOn) {
        lyricShown = false;
      }
    }
    if (lyricShown) {
      textAlign(CENTER);
      noStroke();
      let lyricSizeY = fake0 + height - fakeHeight
      stroke(255);
      strokeWeight(bigStroke);
      fill(colorScheme.midColors[lyricFillIndex]);
      if (lyricTop) {
        rect(-100, lyricPosY - 100, width + 200, lyricSizeY + 100);
      } else {
        rect(-100, lyricPosY, width + 200, lyricSizeY + 100);
      }
      if (swapColors) {
        fill(colorScheme.bgColors[textFillIndex]);
      } else {
        fill(255);
      }
      noStroke();
      textFont(digitalDisco, height / 3);
      let textScale = 1;
      if (textArray.length > 0) {
        if (textArray[textArrayIndex].length > maxCharacters) {
          textScale = maxCharacters / textArray[textArrayIndex].length;
        }
        push();
        if (lyricTop) {
          translate(textCurrentX, lyricSizeY - lyricHeight * 0.25);
        } else {
          translate(textCurrentX, lyricPosY + lyricHeight * 0.80);
        }
        scale(textScale, 1);
        text(textArray[textArrayIndex], 0, 0);
        pop();
        textCurrentX = lerp(textCurrentX, centerX, 0.1);
      }
    }
    //TIMER
    if (int(currentSong.currentTime()) % 60 < 10) {
      extra0 = ":0";
    } else {
      extra0 = ":"
    }
    fill(colorScheme.midColors[3]);
    textFont(digitalDisco, 30);
    textAlign(RIGHT);
    text(int(currentSong.currentTime() / 60) + extra0 + int(currentSong.currentTime() % 60) + "/" + int(currentSong.duration() / 60) + extra02 + int(currentSong.duration() % 60), width - 20, height - 20);
  } else {
    noStroke();
    mapLevel = 0;
    let wavyCircleBGListLength = wavyCircleBGList.length;
    for (let i = 0; i < wavyCircleBGListLength; i++) {
      wavyCircleBGList[i].drawWavyCircle(defaultShapeSize, 0, 0, backAnimationSpeed);
    }
    fill(colorScheme.midColors[3]);
    textFont(digitalDisco, 200);
    text("<click>", width / 2, height / 2 + 100);
  }
}

function increaseSensitivity(amount) {
  bigBass /= 2;
  medBass /= 1.5;
  smallBass /= 1.25;
  bigMid /= 2;
  medMid /= 1.5;
  smallMid /= 1.25;
  bigHigh /= 2;
  medHigh /= 1.5;
  smallHigh /= 1.25;
}

function decreaseSensitivity(amount) {
  bigBass *= 2;
  medBass *= 1.5;
  smallBass *= 1.25;
  bigMid *= 2;
  medMid *= 1.5;
  smallMid *= 1.25;
  bigHigh *= 2;
  medHigh *= 1.5;
  smallHigh *= 1.25;
}

function bigBassBeat(direction = random(0, TAU), distance = random(hidth * 0.6, hidth * 0.8), shape = random(bassShapes)) {
  shapeList.push(new ShapeRadial(direction, distance, random(hidth * 0.4, hidth * 0.5), shape, random(colorScheme.bassColors), random(6, 8)));
}
function medBassBeat(direction = random(0, TAU), distance = random(hidth * 0.5, hidth * 0.7), shape = random(bassShapes)) {
  shapeList.push(new ShapeRadial(direction, distance, random(hidth * 0.4, hidth * 0.5), shape, random(colorScheme.bassColors), random(5, 7)));
}
function smallBassBeat(direction = random(0, TAU), distance = random(hidth * 0.5, hidth * 0.7), shape = random(bassShapes)) {
  shapeList.push(new ShapeRadial(direction, distance, random(hidth * 0.4, hidth * 0.5), shape, random(colorScheme.bassColors), random(5, 7)));
}
function bigMidBeat(direction = random(0, TAU), distance = random(hidth * 0.4, hidth * 0.6), shape = random(midShapes)) {
  shapeList.push(new ShapeRadial(direction, distance, random(hidth * 0.2, hidth * 0.3), shape, random(colorScheme.midColors), random(3, 6)));
}
function medMidBeat(direction = random(0, TAU), distance = random(hidth * 0.4, hidth * 0.6), shape = random(midShapes)) {
  shapeList.push(new ShapeRadial(direction, distance, random(hidth * 0.2, hidth * 0.3), shape, random(colorScheme.midColors), random(3, 6)));
}
function smallMidBeat(direction = random(0, TAU), distance = random(hidth * 0.4, hidth * 0.5), shape = random(midShapes)) {
  shapeList.push(new ShapeRadial(direction, distance, random(hidth * 0.2, hidth * 0.3), shape, random(colorScheme.midColors), random(3, 6)));
}
function bigHighBeat(direction = random(0, TAU), distance = random(hidth * 0.4, hidth * 0.6), shape = random(highShapes)) {
  shapeList.push(new ShapeRadial(direction, distance, random(hidth * 0.1, hidth * 0.2), shape, random(colorScheme.highColors), random(3, 7)));
}
function medHighBeat(direction = random(0, TAU), distance = random(hidth * 0.4, hidth * 0.6), shape = random(highShapes)) {
  shapeList.push(new ShapeRadial(direction, distance, random(hidth * 0.05, hidth * 0.15), shape, random(colorScheme.highColors), random(3, 7)));
}
function smallHighBeat(direction = random(0, TAU), distance = random(hidth * 0.4, hidth * 0.6), shape = random(highShapes)) {
  shapeList.push(new ShapeRadial(direction, distance, random(hidth * 0.05, hidth * 0.1), shape, random(colorScheme.highColors), random(5, 8)));
}

function setAnalagousBrighter(colorArray, amount) {
  if (colorArray[0] > 60 && colorArray[0] < 240) {
    amount = -amount
  }
  return [(360 + colorArray[0] + amount) % 360, colorArray[1], colorArray[2]];
}

function setAnalagousDarker(colorArray, amount) {
  if (colorArray[0] < 60 || colorArray[0] > 240) {
    amount = -amount
  }
  return [(360 + colorArray[0] + amount) % 360, colorArray[1], colorArray[2]];
}

function wavyEllipse(x, y, diameter, time, detail = 128, waveAmount = 11, waveSize = diameter / 30) {
  let radius = diameter / 2;
  let step = TAU / detail;

  beginShape();
  for (let i = 0; i <= detail; i++) {
    let angle = step * i;
    let xAngle = cos(angle);
    let yAngle = sin(angle);
    let magnitude = radius + sin(angle * waveAmount + time) * waveSize;
    vertex(x + xAngle * magnitude, y + yAngle * magnitude);
  }
  endShape();
}

function generateNewWavyCircleBG() {
  wavyCircleBGList = [];
  let top = false;
  for (let i = 0; i < random(1, 6); i++) {
    let y = 0;
    top = !top;
    if (top) {
      y = random(height / 4, 0);
    } else {
      y = height + random(0, height / 4);
    }
    let wavyCircle = new WavyCircle(random(hidth / 2, hidth), 0, 0, random(-3, 3), 4, random(0, width), y, int(random(10, 20)));
    wavyCircleBGList.push(wavyCircle);
  }
}

//All functions ending in "Grid" draw a tile of the grid when called.
function triangleGrid(x, y, sizeX, sizeY, rotation, gap) {
  let leftX = sizeX * gap - sizeX/2;
  let rightX = sizeX/2 - sizeX * gap;
  let topY = sizeY * gap - sizeY/2;
  let bottomY = sizeY/2 - sizeY * gap;
  push();
  translate(x + sizeX/2, y + sizeY/2);
  rotate(rotation);
  if (rotation == PI/2 || rotation == 3 * PI/2) {
    scale(sizeY/sizeX, sizeX/sizeY);
  }
  triangle(rightX, topY, rightX, bottomY, leftX, bottomY);
  pop();
}

function triCornerGrid(x, y, sizeX, sizeY, rotation, gap) {
  let leftX = sizeX * gap - sizeX/2;
  let rightX = sizeX/2 - sizeX * gap;
  let topY = sizeY * gap - sizeY/2;
  let bottomY = sizeY/2 - sizeY * gap;
  push();
  translate(x + sizeX/2, y + sizeY/2);
  rotate(rotation);
  if (rotation == PI/2 || rotation == 3 * PI/2) {
    scale(sizeY/sizeX, sizeX/sizeY);
  }
  triangle(rightX, -sizeY/6, rightX, bottomY, -sizeX/6, bottomY);
  triangle(leftX, sizeY/6, leftX, topY, sizeX/6, topY);
  pop();
}

function diagGrid(x, y, sizeX, sizeY, rotation, gap) {
  let leftX = sizeX * gap - sizeX/2;
  let rightX = sizeX/2 - sizeX * gap;
  let topY = sizeY * gap - sizeY/2;
  let bottomY = sizeY/2 - sizeY * gap;
  push();
  translate(x + sizeX/2, y + sizeY/2);
  rotate(rotation);
  if (rotation == PI/2 || rotation == 3 * PI/2) {
    scale(sizeY/sizeX, sizeX/sizeY);
  }
  beginShape();
  vertex(leftX, topY);
  vertex(leftX + sizeX/3, topY);
  vertex(rightX, bottomY - sizeY/3);
  vertex(rightX, bottomY);
  vertex(rightX - sizeX/3, bottomY);
  vertex(leftX, topY + sizeY/3);
  vertex(leftX, topY);
  endShape();
  pop();
}

function emptyGrid(x, y, sizeX, sizeY, rotation, colors, gap) {
  
}

function semiCircleGrid(x, y, sizeX, sizeY, rotation, gap) {
  let leftX = sizeX * gap - sizeX/2;
  let rightX = sizeX/2 - sizeX * gap;
  let topY = sizeY * gap - sizeY/2;
  let bottomY = sizeY/2 - sizeY * gap;
  push();
  translate(x + sizeX/2, y + sizeY/2);
  rotate(rotation);
  if (rotation == PI/2 || rotation == 3 * PI/2) {
    scale(sizeY/sizeX, sizeX/sizeY);
  }
  arc(0, bottomY, sizeX - (2 * gap * sizeX), sizeY - (2 * gap * sizeY), PI, 0);
  pop();
}

function hollowSquareGrid(x, y, sizeX, sizeY, rotation, gap) {
  let leftX = sizeX * gap - sizeX/2;
  let rightX = sizeX/2 - sizeX * gap;
  let topY = sizeY * gap - sizeY/2;
  let bottomY = sizeY/2 - sizeY * gap;
  push();
  translate(x + sizeX/2, y + sizeY/2);
  rotate(rotation);
  if (rotation == PI/2 || rotation == 3 * PI/2) {
    scale(sizeY/sizeX, sizeX/sizeY);
  }
  beginShape();
  vertex(leftX, topY);
  vertex(leftX, bottomY);
  vertex(rightX, bottomY);
  vertex(rightX, topY);
  vertex(leftX, topY);
  beginContour();
  vertex(leftX + sizeX/6, topY + sizeY/6);
  vertex(rightX - sizeX/6, topY + sizeY/6);
  vertex(rightX - sizeX/6, bottomY - sizeY/6);
  vertex(leftX + sizeX/6, bottomY - sizeY/6);
  vertex(leftX + sizeX/6, topY + sizeY/6);
  endContour();
  endShape();
  pop();
}

function squareGrid(x, y, sizeX, sizeY, rotation, gap) {
  let leftX = sizeX * gap - sizeX/2;
  let rightX = sizeX/2 - sizeX * gap;
  let topY = sizeY * gap - sizeY/2;
  let bottomY = sizeY/2 - sizeY * gap;
  push();
  translate(x + sizeX/2, y + sizeY/2);
  rotate(rotation);
  if (rotation == PI/2 || rotation == 3 * PI/2) {
    scale(sizeY/sizeX, sizeX/sizeY);
  }
  beginShape();
  vertex(leftX + sizeX/6, topY + sizeY/6);
  vertex(rightX - sizeX/6, topY + sizeY/6);
  vertex(rightX - sizeX/6, bottomY - sizeY/6);
  vertex(leftX + sizeX/6, bottomY - sizeY/6);
  vertex(leftX + sizeX/6, topY + sizeY/6);
  endShape();
  pop();
}

function fullGrid(x, y, sizeX, sizeY, rotation, gap) {
  let leftX = sizeX * gap - sizeX/2;
  let rightX = sizeX/2 - sizeX * gap;
  let topY = sizeY * gap - sizeY/2;
  let bottomY = sizeY/2 - sizeY * gap;
  push();
  translate(x + sizeX/2, y + sizeY/2);
  rect(leftX, topY, sizeX - (2 * gap * sizeX), sizeY - (2 * gap * sizeY));
  pop();
}

function fullCircleGrid(x, y, sizeX, sizeY, rotation, gap) {
  push();
  translate(x + sizeX/2, y + sizeY/2);
  ellipse(0, 0, sizeX - 2 * gap, sizeY - 2 * gap)
  pop();
}

function outlineCircleGrid(x, y, sizeX, sizeY, rotation, gap) {
  let radiusX = sizeX - 2 * gap;
  let radiusY = sizeY - 2 * gap;
  push();
  translate(x + sizeX/2, y + sizeY/2);
  beginShape();
  for (let i = 0; i < 32; i++) {
    vertex(cos(i * (TAU / 32)) * radiusX, sin(i * (TAU / 32)) * radiusY);
  }
  beginContour();
  for (let i = 0; i < 32; i++) {
    vertex(cos((32 - i) * (TAU / 32)) * (radiusX / 2), sin((32 - i) * (TAU / 32)) * (radiusY / 2));
  }
  endContour();
  endShape();
  pop();
}

function twoCircleHalvesGrid(x, y, sizeX, sizeY, rotation, gap) {
  let leftX = sizeX * gap - sizeX/2;
  let rightX = sizeX/2 - sizeX * gap;
  let topY = sizeY * gap - sizeY/2;
  let bottomY = sizeY/2 - sizeY * gap;
  push();
  translate(x + sizeX/2, y + sizeY/2);
  rotate(rotation);
  if (rotation == PI/2 || rotation == 3 * PI/2) {
    scale(sizeY/sizeX, sizeX/sizeY);
  }
  arc(0, bottomY, sizeX - (2 * gap * sizeX), sizeY - (2 * gap * sizeY), PI, 0);
  arc(0, topY, sizeX - (2 * gap * sizeX), sizeY - (2 * gap * sizeY), 0, PI);
  pop();
}

function diagGridFull(x, y, sizeX, sizeY, rotation, gap) {
  let leftX = sizeX * gap - sizeX/2;
  let rightX = sizeX/2 - sizeX * gap;
  let topY = sizeY * gap - sizeY/2;
  let bottomY = sizeY/2 - sizeY * gap;
  push();
  translate(x + sizeX/2, y + sizeY/2);
  rotate(rotation);
  if (rotation == PI/2 || rotation == 3 * PI/2) {
    scale(sizeY/sizeX, sizeX/sizeY);
  }
  beginShape();
  vertex(leftX, topY);
  vertex(leftX + sizeX/3, topY);
  vertex(rightX, bottomY - sizeY/3);
  vertex(rightX, bottomY);
  vertex(rightX - sizeX/3, bottomY);
  vertex(leftX, topY + sizeY/3);
  vertex(leftX, topY);
  endShape();
  triangle(leftX, bottomY, leftX, bottomY - sizeY/3, leftX + sizeX/3, bottomY);
  triangle(rightX, topY, rightX, topY + sizeY/3, rightX - sizeX/3, topY);
  pop();
}

function thinVerticalGrid(x, y, sizeX, sizeY, rotation, gap) {
  let leftX = sizeX * gap - sizeX/2;
  let rightX = sizeX/2 - sizeX * gap;
  let topY = sizeY * gap - sizeY/2;
  let bottomY = sizeY/2 - sizeY * gap;
  push();
  translate(x + sizeX/2, y + sizeY/2);
  let thickX = sizeX / 20;
  rect(-thickX, topY, thickX * 2, sizeY);
  pop();
}

function thinHorizontalGrid(x, y, sizeX, sizeY, rotation, gap) {
  let leftX = sizeX * gap - sizeX/2;
  let rightX = sizeX/2 - sizeX * gap;
  let topY = sizeY * gap - sizeY/2;
  let bottomY = sizeY/2 - sizeY * gap;
  push();
  translate(x + sizeX/2, y + sizeY/2);
  let thickY = sizeY / 20;
  rect(leftX, -thickY, sizeX, thickY * 2);
  pop();
}

function thickVerticalGrid(x, y, sizeX, sizeY, rotation, gap) {
  let leftX = sizeX * gap - sizeX/2;
  let rightX = sizeX/2 - sizeX * gap;
  let topY = sizeY * gap - sizeY/2;
  let bottomY = sizeY/2 - sizeY * gap;
  push();
  translate(x + sizeX/2, y + sizeY/2);
  let thickX = sizeX / 10;
  rect(-thickX, topY, thickX * 2, sizeY);
  pop();
}

function thickHorizontalGrid(x, y, sizeX, sizeY, rotation, gap) {
  let leftX = sizeX * gap - sizeX/2;
  let rightX = sizeX/2 - sizeX * gap;
  let topY = sizeY * gap - sizeY/2;
  let bottomY = sizeY/2 - sizeY * gap;
  push();
  translate(x + sizeX/2, y + sizeY/2);
  let thickY = sizeY / 10;
  rect(leftX, -thickY, sizeX, thickY * 2);
  pop();
}

function thinGrid(x, y, sizeX, sizeY, rotation, gap) {
  let leftX = sizeX * gap - sizeX/2;
  let rightX = sizeX/2 - sizeX * gap;
  let topY = sizeY * gap - sizeY/2;
  let bottomY = sizeY/2 - sizeY * gap;
  push();
  translate(x + sizeX/2, y + sizeY/2);
  let thickX = sizeX / 20;
  let thickY = sizeY / 20;
  rect(-thickX, topY, thickX * 2, sizeY);
  rect(leftX, -thickY, sizeX, thickY * 2);
  pop();
}

function thickGrid(x, y, sizeX, sizeY, rotation, gap) {
  let leftX = sizeX * gap - sizeX/2;
  let rightX = sizeX/2 - sizeX * gap;
  let topY = sizeY * gap - sizeY/2;
  let bottomY = sizeY/2 - sizeY * gap;
  push();
  translate(x + sizeX/2, y + sizeY/2);
  let thickX = sizeX / 10;
  let thickY = sizeY / 10;
  rect(-thickX, topY, thickX * 2, sizeY);
  rect(leftX, -thickY, sizeX, thickY * 2);
  pop();
}

function spikeGrid(x, y, sizeX, sizeY, rotation, gap) {
  let leftX = sizeX * gap - sizeX/2;
  let rightX = sizeX/2 - sizeX * gap;
  let topY = sizeY * gap - sizeY/2;
  let bottomY = sizeY/2 - sizeY * gap;
  push();
  translate(x + sizeX/2, y + sizeY/2);
  rotate(rotation);
  if (rotation == PI/2 || rotation == 3 * PI/2) {
    scale(sizeY/sizeX, sizeX/sizeY);
  }
  triangle(leftX, bottomY, rightX, bottomY, 0, topY);
  pop();
}