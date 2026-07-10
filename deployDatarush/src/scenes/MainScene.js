import PlayerController from "../entities/PlayerController.js";

export default class MainScene extends Phaser.Scene {
    constructor() {
        super("MainScene");
    }

    create() {
        this.ground = this.add.rectangle(400, 430, 800, 40, 0x333333);
        this.physics.add.existing(this.ground, true);

        this.player = new PlayerController(this, 100, 300);

        this.physics.add.collider(this.player.sprite, this.ground);
    }

    update(time, delta) {
        this.player.update(time, delta);
    }
}
