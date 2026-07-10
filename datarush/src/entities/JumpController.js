export default class JumpController {
    constructor(sprite, keys) {
        this.sprite = sprite;
        this.keys = keys;

        // --- Parámetros de salto ---
        this.JUMP_VELOCITY = -450;
        this.LANDING_RECOVERY_TIME = 270;
        this.JUMP_CHARGE_TIME = 120;

        // --- Estado interno ---
        this.wasInAir = false;
        this.landingCooldown = 0;
        this.charging = false;
        this.chargeRemaining = 0;
    }

    update(delta) {
        const body = this.sprite.body;
        const onGround = body.blocked.down;

        // --- Detección de aterrizaje ---
        if (onGround && this.wasInAir) {
            this.landingCooldown = this.LANDING_RECOVERY_TIME;
            this.charging = false;
        }
        this.wasInAir = !onGround;

        if (this.landingCooldown > 0) {
            this.landingCooldown -= delta;
            if (this.landingCooldown < 0) this.landingCooldown = 0;
        }

        // --- Inicio de la carga (ahora con isDown, para repetir mientras se mantenga) ---
        const canJump = onGround && this.landingCooldown <= 0;
        if (this.keys.up.isDown && canJump && !this.charging) {
            this.charging = true;
            this.chargeRemaining = this.JUMP_CHARGE_TIME;
        }

        // --- Progreso de la carga y ejecución del salto ---
        if (this.charging) {
            if (!onGround) {
                this.charging = false;
            } else {
                this.chargeRemaining -= delta;
                if (this.chargeRemaining <= 0) {
                    body.setVelocityY(this.JUMP_VELOCITY);
                    this.charging = false;
                }
            }
        }
    }

    getChargeProgress() {
        if (!this.charging) return 0;
        return 1 - Phaser.Math.Clamp(this.chargeRemaining / this.JUMP_CHARGE_TIME, 0, 1);
    }
}
