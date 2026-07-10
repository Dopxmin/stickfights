// src/game.js

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 450,
    backgroundColor: "#1a2140",
    physics: {
        default: "arcade",
        arcade: {
            gravity: { y: 2008 }, // gravedad hacia abajo
            debug: true, // true mientras desarrollas, para ver hitboxes
        },
    },
    scene: {
        preload,
        create,
        update,
    },
};

let player;
let cursors;
let ground;

function preload() {
    // por ahora no cargamos sprites, usamos formas simples
}

function create() {
    // "suelo" temporal, una plataforma fija para probar física
    ground = this.add.rectangle(400, 430, 800, 40, 0x333333);
    this.physics.add.existing(ground, true); // true = cuerpo estático

    // el "stickman" placeholder: un rectángulo
    player = this.add.rectangle(100, 300, 30, 50, 0xffffff);
    this.physics.add.existing(player); // cuerpo dinámico (afectado por gravedad)
    player.body.setCollideWorldBounds(true);

    // colisión entre el jugador y el suelo
    this.physics.add.collider(player, ground);

    // controles de teclado
    cursors = this.input.keyboard.createCursorKeys();
}

function update() {
    const speed = 333;
    const onGround = player.body.blocked.down;

    // movimiento horizontal
    if (cursors.left.isDown) {
        player.body.setVelocityX(-speed);
    } else if (cursors.right.isDown) {
        player.body.setVelocityX(speed);
    } else {
        player.body.setVelocityX(0);
    }

    // salto (solo si está tocando el suelo)
    if (cursors.up.isDown && onGround) {
        player.body.setVelocityY(-500);
    }
}

const game = new Phaser.Game(config);
