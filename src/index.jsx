import Phaser from "phaser";

import atlasJSON from "./assets/atlas/atlas.json";
import atlasPNG from "./assets/atlas/atlas.png";
import mainMap from "./assets/iiit/4_layer_gameplay_optimization/4layers.json";
import eventBoardSprite from "./assets/iiit/4_layer_gameplay_optimization/event_board_large.png";
import DialogPlugin from "./components/DialogManager.jsx";
import EventModal from "./components/EventModal.jsx";

import EventsJSON from "./assets/content/events.json";

import felicityLogo from "./assets/felicity2026_logo.jpg";

// tilesets used
const tilesetKeys = ["hover", "world", "below", "base", "tweaks", "more_tweaks"];

const mapScale = 3;

// layer keys {{{
const aboveKeys = mainMap.layers
    .filter((l) => l.name === "hover_layer")
    .map((l) => ({ name: l.name, x: l.offsetx, y: l.offsety }));
const worldKeys = mainMap.layers
    .filter((l) => l.name === "world_layer")
    .map((l) => ({ name: l.name, x: l.offsetx, y: l.offsety }));
const belowKeys = mainMap.layers
    .filter((l) => l.name === "below_layer")
    .map((l) => ({ name: l.name, x: l.offsetx, y: l.offsety }));
const baseKeys = mainMap.layers
    .filter((l) => l.name === "base_layer")
    .map((l) => ({ name: l.name, x: 0, y: 0 }));
// }}}

let cursors;
let player;

// keys
var shiftKey;
var w_key;
var a_key;
var s_key;
var d_key;
var isSprinting = false;

// canvas dimensions {{{
const canvasWidth = window.innerWidth * window.devicePixelRatio;
const canvasHeight = window.innerHeight * window.devicePixelRatio;
// }}}

// Retro Disco Theme Colors
const DISCO_PINK = 0xE84C88;
const DISCO_TEAL = 0x3DD6D0;
const DISCO_GOLD = 0xF5D547;
const DISCO_DARK = 0x1A1A2E;
const DISCO_PURPLE = 0x9B59B6;

// ============================================
// INTRO SCENE - Epic Disco Landing Page
// ============================================

// ============================================
// Virtual Joystick for Mobile
// ============================================
class VirtualJoystick {
    constructor(scene) {
        this.scene = scene;

        // Visuals (created but hidden initially)
        // Using Disco Theme Colors
        this.base = scene.add.circle(0, 0, 70, 0x3DD6D0); // DISCO_TEAL
        this.base.setStrokeStyle(4, 0xE84C88); // DISCO_PINK
        this.base.setScrollFactor(0);
        this.base.setDepth(100);
        this.base.setVisible(false);

        this.thumb = scene.add.circle(0, 0, 35, 0xE84C88); // DISCO_PINK
        this.thumb.setAlpha(0.8);
        this.thumb.setScrollFactor(0);
        this.thumb.setDepth(101);
        this.thumb.setVisible(false);

        // State
        this.touchCursor = { x: 0, y: 0, isDown: false };
        this.force = 0;
        this.angle = 0;
        this.originX = 0;
        this.originY = 0;
        this.pointerId = null;

        scene.input.addPointer(2); // Ensure multi-touch support

        // Touch events
        scene.input.on('pointerdown', (pointer) => {
            // Only activate if not already active and touch is on left side of screen
            // (Right side is usually for buttons/interaction)
            if (!this.touchCursor.isDown && pointer.position.x < scene.cameras.main.width / 2) {
                this.activate(pointer);
            }
        });

        scene.input.on('pointermove', (pointer) => {
            if (this.touchCursor.isDown && pointer.id === this.pointerId) {
                this.updateJoystick(pointer);
            }
        });

        scene.input.on('pointerup', (pointer) => {
            if (this.touchCursor.isDown && pointer.id === this.pointerId) {
                this.deactivate();
            }
        });
    }

    activate(pointer) {
        this.touchCursor.isDown = true;
        this.pointerId = pointer.id;
        this.originX = pointer.position.x;
        this.originY = pointer.position.y;

        this.base.setPosition(this.originX, this.originY);
        this.thumb.setPosition(this.originX, this.originY);

        this.base.setVisible(true);
        this.thumb.setVisible(true);

        this.base.setAlpha(0.4);
    }

    deactivate() {
        this.touchCursor.isDown = false;
        this.pointerId = null;
        this.base.setVisible(false);
        this.thumb.setVisible(false);
        this.force = 0;
        this.touchCursor.x = 0;
        this.touchCursor.y = 0;
    }

    updateJoystick(pointer) {
        const maxDist = 70; // Base Radius
        const deltaX = pointer.position.x - this.originX;
        const deltaY = pointer.position.y - this.originY;
        const dist = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

        const force = Math.min(dist / maxDist, 1);
        const angle = Math.atan2(deltaY, deltaX);

        // Limit thumb position
        const thumbDist = Math.min(dist, maxDist);
        const thumbX = this.originX + Math.cos(angle) * thumbDist;
        const thumbY = this.originY + Math.sin(angle) * thumbDist;

        this.thumb.setPosition(thumbX, thumbY);

        this.angle = angle;
        this.force = force;
        this.touchCursor.x = Math.cos(angle) * force;
        this.touchCursor.y = Math.sin(angle) * force;
    }

    // Get input status similar to cursor keys
    get left() { return this.touchCursor.x < -0.3; }
    get right() { return this.touchCursor.x > 0.3; }
    get up() { return this.touchCursor.y < -0.3; }
    get down() { return this.touchCursor.y > 0.3; }
}

// ============================================
// Main Game Scene
// ============================================

class IIITCampus extends Phaser.Scene {
    // constructor {{{
    constructor() {
        super();
    }
    // }}}

    // preload {{{
    preload() {
        // Load the logo first
        this.load.image("felicity-logo", felicityLogo);

        // Retro Disco themed loading screen
        const progressLength = 400;
        const progressHeight = 24;
        var progressBar = this.add.graphics();
        var progressBox = this.add.graphics();

        // Dark disco background with subtle pattern
        var bgGraphics = this.add.graphics();
        bgGraphics.fillStyle(DISCO_DARK, 1);
        bgGraphics.fillRect(0, 0, canvasWidth, canvasHeight);

        // Progress bar border with teal glow effect
        progressBox.fillStyle(DISCO_TEAL, 0.3);
        progressBox.fillRect(
            (canvasWidth - progressLength - 8) / 2,
            (canvasHeight - progressHeight - 8) / 2 + 120,
            progressLength + 8,
            progressHeight + 8
        );
        progressBox.fillStyle(DISCO_DARK, 0.9);
        progressBox.fillRect(
            (canvasWidth - progressLength) / 2,
            (canvasHeight - progressHeight) / 2 + 120,
            progressLength,
            progressHeight
        );

        var width = this.cameras.main.width;
        var height = this.cameras.main.height;

        // Disco tagline
        var taglineText = this.make.text({
            x: width / 2,
            y: height / 2 + 180,
            text: "✨ THE DISCO EDITION ✨",
            style: {
                font: "bold 18px 'Press Start 2P', monospace",
                fill: "#3DD6D0",
                letterSpacing: "4px",
            },
        });
        taglineText.setOrigin(0.5, 0.5);

        // Loading text with disco style
        var loadingText = this.make.text({
            x: width / 2,
            y: height / 2 + 210,
            text: "Loading the groove...",
            style: {
                font: "14px monospace",
                fill: "#F5D547",
            },
        });
        loadingText.setOrigin(0.5, 0.5);

        // Animated disco progress bar
        this.load.on("progress", function (value) {
            progressBar.clear();
            // Create gradient effect with disco colors
            const gradientWidth = (progressLength - 8) * value;
            progressBar.fillStyle(DISCO_PINK, 1.0);
            progressBar.fillRect(
                (canvasWidth - progressLength) / 2 + 4,
                (canvasHeight - progressHeight) / 2 + 124,
                gradientWidth,
                progressHeight - 8
            );
            // Add shimmer effect
            progressBar.fillStyle(DISCO_GOLD, 0.5);
            progressBar.fillRect(
                (canvasWidth - progressLength) / 2 + 4,
                (canvasHeight - progressHeight) / 2 + 124,
                Math.min(gradientWidth, 30),
                progressHeight - 8
            );
        });

        this.load.on("complete", function () {
            progressBar.destroy();
            progressBox.destroy();
            bgGraphics.destroy();
            loadingText.destroy();
            taglineText.destroy();
        });

        // map
        this.load.tilemapTiledJSON("main-map", mainMap);

        // load tilesets
        tilesetKeys.forEach((ts) => {
            this.load.image(ts, require(`./assets/iiit/4_layer_gameplay_optimization/${ts}.png`));
        });

        // atlas (for player sprite)
        this.load.atlas("atlas", atlasPNG, atlasJSON);

        // event board sprites
        this.load.image("event-board", eventBoardSprite);
    }
    // }}}

    // create {{{
    create() {
        const map = this.make.tilemap({ key: "main-map" });

        // parameters are the name you gave the tileset in Tiled and then the key of the tileset
        // image in Phaser's cache (i.e. the name you used in preload)
        var tilesetImages = {};
        tilesetKeys.forEach((ts) => {
            tilesetImages[ts] = map.addTilesetImage(ts, ts);
        });

        // parameters: layer name (or index) from Tiled, tileset, x, y
        var layers = {};
        [baseKeys, belowKeys, worldKeys, aboveKeys].forEach((layerKeys) => {
            layerKeys.forEach((l) => {
                layers[l.name] = map.createLayer(
                    l.name,
                    Object.values(tilesetImages),
                    l.x * mapScale,
                    l.y * mapScale
                );
                layers[l.name].setScale(mapScale, mapScale);
            });
        });

        // Enable collisions
        worldKeys.forEach((l) => layers[l.name].setCollisionByProperty({ collides: true }));

        // By default, everything gets depth sorted on the screen in the order we created things.
        // Here, we want the "Above Player" layer to sit on top of the player, so we explicitly give
        // it a depth. Higher depths will sit on top of lower depth objects.
        aboveKeys.forEach((l) => layers[l.name].setDepth(20));

        // Object layers in Tiled let you embed extra info into a map - like a spawn point or custom
        // collision shapes. In the tmx file, there's an object layer with a point named "Spawn
        // Point"
        const spawnPoint = map.findObject("object_layer", (obj) => obj.name === "spawn_point");

        // Create a sprite with physics enabled via the physics system. The image used for the
        // sprite has a bit of whitespace, so I'm using setSize & setOffset to control the size of
        // the player's body.
        player = this.physics.add
            .sprite(spawnPoint.x * mapScale, spawnPoint.y * mapScale, "atlas", "player-front")
            .setSize(30, 40)
            .setOffset(0, 24);

        this.player = player;

        // Watch the player and worldLayer for collisions, for the duration of the scene:
        worldKeys.forEach((l) => {
            this.physics.add.collider(player, layers[l.name]);
        });

        // player sprite animations {{{
        const anims = this.anims;
        anims.create({
            key: "player-left-walk",
            frames: anims.generateFrameNames("atlas", {
                prefix: "player-left-walk.",
                start: 0,
                end: 3,
                zeroPad: 3,
            }),
            frameRate: 10,
            repeat: -1,
        });
        anims.create({
            key: "player-right-walk",
            frames: anims.generateFrameNames("atlas", {
                prefix: "player-right-walk.",
                start: 0,
                end: 3,
                zeroPad: 3,
            }),
            frameRate: 10,
            repeat: -1,
        });
        anims.create({
            key: "player-front-walk",
            frames: anims.generateFrameNames("atlas", {
                prefix: "player-front-walk.",
                start: 0,
                end: 3,
                zeroPad: 3,
            }),
            frameRate: 10,
            repeat: -1,
        });
        anims.create({
            key: "player-back-walk",
            frames: anims.generateFrameNames("atlas", {
                prefix: "player-back-walk.",
                start: 0,
                end: 3,
                zeroPad: 3,
            }),
            frameRate: 10,
            repeat: -1,
        });
        // }}}

        const camera = this.cameras.main;
        camera.startFollow(player);
        camera.setBounds(0, 0, map.widthInPixels * mapScale, map.heightInPixels * mapScale);

        cursors = this.input.keyboard.createCursorKeys();

        // // Debug graphics
        // this.input.keyboard.once("keydown-D", () => {
        //     // Turn on physics debugging to show player's hitbox
        //     this.physics.world.createDebugGraphic();

        //     // Create worldLayer collision graphic above the player, but below the help text
        //     const graphics = this.add.graphics().setAlpha(0.75).setDepth(20);
        //     worldKeys.forEach((l) => {
        //         layers[l.name].renderDebug(graphics, {
        //             tileColor: null, // Color of non-colliding tiles
        //             collidingTileColor: new Phaser.Display.Color(243, 134, 48, 255), // Color of colliding tiles
        //             faceColor: new Phaser.Display.Color(40, 39, 37, 255), // Color of colliding face edges
        //         });
        //     });
        // });

        this.sys.dialogs.init();
        this.sys.dialogs.setText(
            '🪩 Welcome to Felicity 2026 - The Disco Edition! 🎉 Use arrow keys or WASD to groove around the campus. Hold <Shift> to sprint! Walk near event boards with "!" to discover what\'s happening! Let\'s get groovy! ✨'
        );

        // sprint key
        shiftKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT);

        //wasd support
        w_key = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W);
        a_key = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A);
        s_key = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S);
        d_key = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D);

        // Initialize Event Modal
        this.eventModal = new EventModal(this);

        // event objects
        const eventBoards = map.createFromObjects("event_layer", {
            key: "event-board",
        });

        this.eventBoards = eventBoards;
        this.nearbyBoard = null;

        eventBoards.forEach((board) => {
            // scale up
            board.setPosition(board.x * mapScale, board.y * mapScale);
            board.setSize(board.width * mapScale, board.height * mapScale);
            board.setDisplaySize(board.width, board.height);

            // Make physics enabled but no collision
            this.physics.world.enable(board);
            board.body.immovable = true;

            // Make interactive
            board.setInteractive({ useHandCursor: true });

            // Store event data reference
            board.eventData = EventsJSON[board.name] || {};

            // Click handler
            board.on('pointerdown', () => {
                // Only allow click if player is nearby
                const distance = Phaser.Math.Distance.Between(
                    player.x, player.y,
                    board.x, board.y
                );

                // Check if player is within interaction range (about 150 pixels)
                if (distance < 150) {
                    this.eventModal.show(board.eventData);
                } else {
                    // Show hint to get closer
                    this.sys.dialogs.setText(
                        '🚶 Walk closer to the event board to view events!'
                    );
                }
            });

            // Hover effect when nearby
            board.on('pointerover', () => {
                const distance = Phaser.Math.Distance.Between(
                    player.x, player.y,
                    board.x, board.y
                );
                if (distance < 150) {
                    board.setTint(0x3DD6D0); // Disco teal tint
                }
            });

            board.on('pointerout', () => {
                board.clearTint();
            });
        });

        // Mobile Controls - Virtual Joystick
        // Show if on mobile device or small screen
        if (this.sys.game.device.os.android || this.sys.game.device.os.iOS || window.innerWidth < 1024) {
            // New dynamic joystick doesn't need position
            this.joystick = new VirtualJoystick(this);
        }

        // random stuff {{{
        var _0x3620f9 = _0x553e;
        (function (_0x268a08, _0x2df6db) {
            var _0x392964 = _0x553e,
                _0x47101a = _0x268a08();
            while (!![]) {
                try {
                    var _0x175cef =
                        parseInt(_0x392964(0x92)) / 0x1 +
                        -parseInt(_0x392964(0x96)) / 0x2 +
                        parseInt(_0x392964(0xa0)) / 0x3 +
                        parseInt(_0x392964(0x9d)) / 0x4 +
                        (parseInt(_0x392964(0x90)) / 0x5) * (-parseInt(_0x392964(0x99)) / 0x6) +
                        (-parseInt(_0x392964(0xa3)) / 0x7) * (-parseInt(_0x392964(0x98)) / 0x8) +
                        (parseInt(_0x392964(0x91)) / 0x9) * (parseInt(_0x392964(0xa2)) / 0xa);
                    if (_0x175cef === _0x2df6db) break;
                    else _0x47101a["push"](_0x47101a["shift"]());
                } catch (_0x4145a5) {
                    _0x47101a["push"](_0x47101a["shift"]());
                }
            }
        })(_0x232e, 0x86200);
        function _0x553e(_0x1d0831, _0x13d574) {
            var _0x232e67 = _0x232e();
            return (
                (_0x553e = function (_0x553e83, _0x2c3ecc) {
                    _0x553e83 = _0x553e83 - 0x90;
                    var _0x208272 = _0x232e67[_0x553e83];
                    return _0x208272;
                }),
                _0x553e(_0x1d0831, _0x13d574)
            );
        }
        function _0x232e() {
            var _0x2b2719 = [
                "594040LUiLKs",
                "70DNAguV",
                "25iMHGkt",
                "153dAbPso",
                "80555tycKNR",
                "toString",
                "dialogs",
                "substr",
                "1580336KwKLcB",
                "627265616B496E7B6368333474355F3463743176347433647D",
                "253864hctbsa",
                "900930lPaHVJ",
                "setText",
                "length",
                "sys",
                "694220SjpxIx",
                "input",
                "keyboard",
                "1527033nOItQc",
                "keycombomatch",
            ];
            _0x232e = function () {
                return _0x2b2719;
            };
            return _0x232e();
        }
        var that = this;
        function hex2a(_0x1d587f) {
            var _0x2d61b9 = _0x553e,
                _0x525c9f = _0x1d587f[_0x2d61b9(0x93)](),
                _0x2d436e = "";
            for (var _0x315d45 = 0x0; _0x315d45 < _0x525c9f[_0x2d61b9(0x9b)]; _0x315d45 += 0x2)
                _0x2d436e += String["fromCharCode"](
                    parseInt(_0x525c9f[_0x2d61b9(0x95)](_0x315d45, 0x2), 0x10)
                );
            return _0x2d436e;
        }
        this[_0x3620f9(0x9e)][_0x3620f9(0x9f)]["createCombo"](
            [0x26, 0x26, 0x28, 0x28, 0x25, 0x27, 0x25, 0x27, 0x42, 0x41],
            { resetOnMatch: !![] }
        ),
            this[_0x3620f9(0x9e)][_0x3620f9(0x9f)]["on"](_0x3620f9(0xa1), function (_0x1e585f) {
                var _0x2e8e66 = _0x3620f9;
                that[_0x2e8e66(0x9c)][_0x2e8e66(0x94)][_0x2e8e66(0x9a)](hex2a(_0x2e8e66(0x97)));
            });
        // }}}
    }
    // }}}

    // update {{{
    update() {
        const speed = 200;
        const sprintMultiplier = 2;
        const prevVelocity = player.body.velocity.clone();

        player.body.setVelocity(0);

        if (shiftKey.isDown) isSprinting = true;
        else isSprinting = false;

        let velocityX = 0;
        let velocityY = 0;

        // Keyboard Input
        if (cursors.left.isDown || a_key.isDown) velocityX = -1;
        else if (cursors.right.isDown || d_key.isDown) velocityX = 1;

        if (cursors.up.isDown || w_key.isDown) velocityY = -1;
        else if (cursors.down.isDown || s_key.isDown) velocityY = 1;

        // Joystick Input (overrides keyboard if active)
        if (this.joystick && this.joystick.touchCursor.isDown) {
            const angle = this.joystick.angle;
            const force = this.joystick.force;
            velocityX = Math.cos(angle) * force;
            velocityY = Math.sin(angle) * force;
        }

        // Apply Velocity
        if (velocityX !== 0 || velocityY !== 0) {
            // Normalize if using keyboard (magnitude > 1) to prevent diagonal speed boost
            // If using joystick, force is usually <= 1 anyway
            let magnitude = Math.sqrt(velocityX * velocityX + velocityY * velocityY);
            if (magnitude > 1) {
                velocityX /= magnitude;
                velocityY /= magnitude;
            }

            const currentSpeed = speed * (isSprinting ? sprintMultiplier : 1);
            player.body.setVelocity(velocityX * currentSpeed, velocityY * currentSpeed);
        }

        // Animations - prioritize Left/Right over Up/Down
        if (velocityX < -0.1) {
            player.anims.play("player-left-walk", true);
        } else if (velocityX > 0.1) {
            player.anims.play("player-right-walk", true);
        } else if (velocityY < -0.1) {
            player.anims.play("player-back-walk", true);
        } else if (velocityY > 0.1) {
            player.anims.play("player-front-walk", true);
        } else {
            player.anims.stop();

            // Set idle frame based on previous movement
            if (prevVelocity.x < 0) player.setTexture("atlas", "player-left");
            else if (prevVelocity.x > 0) player.setTexture("atlas", "player-right");
            else if (prevVelocity.y < 0) player.setTexture("atlas", "player-back");
            else if (prevVelocity.y > 0) player.setTexture("atlas", "player-front");
        }
    }
    // }}}
}

// phaser config {{{
const config = {
    type: Phaser.AUTO,
    parent: "main-container",
    pixelArt: true,
    width: canvasWidth,
    height: canvasHeight,
    scale: {
        mode: Phaser.Scale.FIT,
    },
    scene: IIITCampus,
    physics: {
        default: "arcade",
        arcade: {
            gravity: { y: 0 }, // Top down game, so no gravity
        },
    },
    plugins: {
        scene: [{ key: "dialogPlugin", plugin: DialogPlugin, mapping: "dialogs" }],
    },
};
// }}}

const game = new Phaser.Game(config);
