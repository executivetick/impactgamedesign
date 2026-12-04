// Space Shooter
// This file is intentionally kept in Game Lab style.
// GameLabJS provides the runtime underneath it.

var Space = createSprite(200, 200);
Space.setAnimation("Space");
Space.scale = 4;

var enemies = new Group();

for (var i = 0; i < 10; i++) {
  var enemy = createSprite(
    randomNumber(30, 370),
    randomNumber(-300, -30)
  );

  enemy.setAnimation("Enemy");
  enemy.scale = 0.2;
  enemy.velocityY = randomNumber(5, 9);

  enemies.add(enemy);
}

var Boss = createSprite(200, 20);
Boss.setAnimation("Boss");
Boss.scale = 0.3;
Boss.velocityX = 4;

var Player = createSprite(200, 380);
Player.setAnimation("Player");
Player.scale = 0.3;

var PlayerHitbox = createSprite(200, 380);

PlayerHitbox.setCollider(
  "rectangle",
  0,
  0,
  25,
  20
);

PlayerHitbox.visible = false;

var score = 0;
var health = 100;
var bossHealth = 100;

var lasers = new Group();
var shootCooldown = 0;

function draw() {
  background("black");

  if (randomNumber(1, 80) == 1) {
    if (randomNumber(0, 1) == 0) {
      Boss.velocityX = -4;
    } else {
      Boss.velocityX = 4;
    }
  }

  if (Boss.x > 350) {
    Boss.velocityX = -4;
  }

  if (Boss.x < 50) {
    Boss.velocityX = 4;
  }

  if (keyDown("d")) {
    Player.x = Player.x + 4;
  }

  if (keyDown("a")) {
    Player.x = Player.x - 4;
  }

  if (Player.x > 380) {
    Player.x = 380;
  }

  if (Player.x < 20) {
    Player.x = 20;
  }

  PlayerHitbox.x = Player.x;
  PlayerHitbox.y = Player.y;

  if (shootCooldown > 0) {
    shootCooldown = shootCooldown - 1;
  }

  if (keyDown("space") && shootCooldown == 0) {
    var laser = createSprite(
      Player.x,
      Player.y - 25
    );

    laser.setAnimation("lazers");
    laser.scale = 0.2;
    laser.velocityY = -10;

    lasers.add(laser);

    shootCooldown = 8;
  }

  for (var i = 0; i < enemies.length; i++) {
    if (enemies[i].isTouching(PlayerHitbox)) {
      health = health - 10;

      enemies[i].y = randomNumber(-150, -30);
      enemies[i].x = randomNumber(30, 370);
    }

    if (enemies[i].y > 420) {
      enemies[i].y = randomNumber(-150, -30);
      enemies[i].x = randomNumber(30, 370);
    }

    if (score > 100) {
      enemies[i].velocityY = 7;
    }

    if (score > 300) {
      enemies[i].velocityY = 9;
    }

    if (score > 500) {
      enemies[i].velocityY = 11;
    }
  }

  for (var i = lasers.length - 1; i >= 0; i--) {
    if (lasers[i].y < 0) {
      lasers[i].remove();
    }
  }

  lasers.overlap(enemies, function(laser, enemy) {
    laser.remove();

    enemy.y = randomNumber(-150, -30);
    enemy.x = randomNumber(30, 370);

    score = score + 10;
  });

  lasers.overlap(Boss, function(laser, boss) {
    laser.remove();

    bossHealth = bossHealth - 5;

    score = score + 10;
  });

  drawSprites();

  fill("white");
  textSize(16);
  text("PLAYER HEALTH", 20, 350);

  fill("red");
  rect(20, 355, 150, 15);

  fill("green");
  rect(
    20,
    355,
    150 * (health / 100),
    15
  );

  fill("white");
  text("BOSS HEALTH", 20, 30);

  fill("red");
  rect(20, 35, 200, 15);

  fill("green");
  rect(
    20,
    35,
    200 * (bossHealth / 100),
    15
  );

  fill("white");
  textSize(20);
  text("Score: " + score, 280, 30);

  fill("white");
  textSize(12);
  text("A/D = Move   SPACE = Shoot", 120, 415);

  if (health <= 0) {
    background("black");

    fill("red");
    textSize(50);
    text("Game Over!", 40, 200);

    fill("white");
    textSize(20);
    text("Score: " + score, 145, 240);

    Player.velocityX = 0;
    Player.velocityY = 0;
    enemies.setVelocityYEach(0);
    Boss.velocityX = 0;
  }

  if (bossHealth <= 0) {
    background("black");

    fill("yellow");
    textSize(50);
    text("YOU WIN!", 70, 200);

    fill("white");
    textSize(20);
    text("Final Score: " + score, 125, 240);

    Player.velocityX = 0;
    Player.velocityY = 0;
    enemies.setVelocityYEach(0);
    Boss.velocityX = 0;
  }
}
