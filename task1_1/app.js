const app = new PIXI.Application({
    width: 800,
    height: 600,
    backgroundColor: 0x1099bb,
    resolution: window.devicePixelRatio || 1,
});

document.body.appendChild(app.view);

const rectangle = new PIXI.Graphics();
rectangle.beginFill(0xFF0000);
rectangle.drawRect(0, 0, 100, 100);
rectangle.endFill();

rectangle.x = app.screen.width / 2;
rectangle.y = app.screen.height / 2;
rectangle.pivot.x = 50;
rectangle.pivot.y = 50;

app.stage.addChild(rectangle);

app.ticker.add(() => {
    rectangle.rotation += 0.01;
});
