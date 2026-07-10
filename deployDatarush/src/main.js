import MainScene from "./scenes/MainScene.js";

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 450,
    backgroundColor: "#1a2140",
    physics: {
        default: "arcade",
        arcade: {
            gravity: { y: 1890 },
            debug: true,
        },
    },
    scene: [MainScene],
};

new Phaser.Game(config);
