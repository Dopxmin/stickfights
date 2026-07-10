import JumpController from "./JumpController.js";

export default class PlayerController {
    constructor(scene, x, y) {
        this.scene = scene;

        // --- Movimiento horizontal ---
        this.MAX_SPEED = 260;
        this.START_ACCEL = 450;
        this.ACCEL = 1400;
        this.START_DECEL = 900; // desaceleración cuando va rápido (más suave)
        this.DECEL = 1800; // desaceleración cuando ya va lento (más brusca, para frenar del todo)

        // --- Jitter ---
        this.JITTER_AMOUNT = 0.12;
        this.JITTER_SPEED = 6;
        this.jitterTime = 0;
        this.jitterSeed = Math.random() * 100;

        // --- Sprite + física ---
        this.sprite = scene.add.rectangle(x, y, 30, 50, 0xffffff);
        scene.physics.add.existing(this.sprite);
        this.sprite.body.setCollideWorldBounds(true);
        this.sprite.body.setMaxVelocity(this.MAX_SPEED, 1000);

        // --- Input ---
        this.keys = scene.input.keyboard.addKeys({
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D,
            up: Phaser.Input.Keyboard.KeyCodes.W,
        });

        // --- Sub-controlador de salto ---
        this.jump = new JumpController(this.sprite, this.keys);
    }

    update(time, delta) {
        const dt = delta / 1000;

        this.handleMovement(dt);
        this.jump.update(delta);
        this.handleJitter(dt);
    }

    handleMovement(dt) {
        const body = this.sprite.body;

        const speedRatio = Phaser.Math.Clamp(Math.abs(body.velocity.x) / this.MAX_SPEED, 0, 1);
        const currentAccel = Phaser.Math.Linear(this.START_ACCEL, this.ACCEL, speedRatio);

        if (this.keys.left.isDown) {
            body.setAccelerationX(-currentAccel);
        } else if (this.keys.right.isDown) {
            body.setAccelerationX(currentAccel);
        } else {
            body.setAccelerationX(0);

            if (Math.abs(body.velocity.x) < 5) {
                body.setVelocityX(0);
            } else {
                // desaceleración también variable: suave a alta velocidad, firme cerca de 0
                const currentDecel = Phaser.Math.Linear(this.DECEL, this.START_DECEL, speedRatio);
                const decelDir = body.velocity.x > 0 ? -1 : 1;
                body.setVelocityX(body.velocity.x + decelDir * currentDecel * dt);
            }
        }
    }

    handleJitter(dt) {
        const body = this.sprite.body;
        const isMoving = Math.abs(body.velocity.x) > 10;

        if (isMoving) {
            this.jitterTime += dt;
            const wave =
                Math.sin(this.jitterTime * this.JITTER_SPEED + this.jitterSeed) * 0.6 +
                Math.sin(this.jitterTime * this.JITTER_SPEED * 2.3 + this.jitterSeed) * 0.4;
            const jitterFactor = 1 + wave * this.JITTER_AMOUNT;

            const dir = Math.sign(body.velocity.x);
            const currentSpeed = Math.abs(body.velocity.x);
            const jitteredSpeed = Phaser.Math.Clamp(currentSpeed * jitterFactor, 0, this.MAX_SPEED * 1.15);

            body.velocity.x = dir * jitteredSpeed;
        }
    }
}
