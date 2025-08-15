const GRID_SIZE = 16;
const CELL_SIZE = 20; // px
const BOARD_PIXEL = GRID_SIZE * CELL_SIZE;

Page({
	data: {
		score: 0,
		bestScore: 0,
		isRunning: false
	},

	onLoad() {
		this.ctx = wx.createCanvasContext('gameCanvas', this);
		this.resetGame();
		const best = wx.getStorageSync('bestScore') || 0;
		this.setData({ bestScore: best });
		this.draw();
	},

	resetGame() {
		this.direction = 'right';
		this.pendingDirection = 'right';
		this.snake = [ { x: 3, y: 8 }, { x: 2, y: 8 }, { x: 1, y: 8 } ];
		this.food = this.randomEmptyCell();
		this.setData({ score: 0 });
	},

	onStart() {
		if (this.data.isRunning) return;
		this.setData({ isRunning: true });
		this.gameLoop = setInterval(() => this.update(), 120);
	},

	onPause() {
		this.setData({ isRunning: false });
		if (this.gameLoop) clearInterval(this.gameLoop);
	},

	onRestart() {
		this.onPause();
		this.resetGame();
		this.draw();
	},

	update() {
		// apply queued direction
		this.direction = this.pendingDirection;

		const head = { ...this.snake[0] };
		if (this.direction === 'up') head.y -= 1;
		if (this.direction === 'down') head.y += 1;
		if (this.direction === 'left') head.x -= 1;
		if (this.direction === 'right') head.x += 1;

		// wall collision
		if (head.x < 0 || head.y < 0 || head.x >= GRID_SIZE || head.y >= GRID_SIZE) {
			this.gameOver();
			return;
		}

		// self collision
		if (this.snake.some((p) => p.x === head.x && p.y === head.y)) {
			this.gameOver();
			return;
		}

		this.snake.unshift(head);
		if (head.x === this.food.x && head.y === this.food.y) {
			this.setData({ score: this.data.score + 1 });
			this.food = this.randomEmptyCell();
		} else {
			this.snake.pop();
		}

		this.draw();
	},

	gameOver() {
		this.onPause();
		const best = Math.max(this.data.bestScore, this.data.score);
		this.setData({ bestScore: best });
		wx.setStorageSync('bestScore', best);
		wx.showToast({ title: '游戏结束', icon: 'none' });
	},

	randomEmptyCell() {
		while (true) {
			const x = Math.floor(Math.random() * GRID_SIZE);
			const y = Math.floor(Math.random() * GRID_SIZE);
			if (!this.snake || !this.snake.some((p) => p.x === x && p.y === y)) {
				return { x, y };
			}
		}
	},

	drawCell(x, y, color) {
		this.ctx.setFillStyle(color);
		this.ctx.fillRect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE - 1, CELL_SIZE - 1);
	},

	drawGrid() {
		this.ctx.setStrokeStyle('#1f2937');
		for (let i = 0; i <= GRID_SIZE; i++) {
			this.ctx.beginPath();
			this.ctx.moveTo(i * CELL_SIZE, 0);
			this.ctx.lineTo(i * CELL_SIZE, BOARD_PIXEL);
			this.ctx.stroke();

			this.ctx.beginPath();
			this.ctx.moveTo(0, i * CELL_SIZE);
			this.ctx.lineTo(BOARD_PIXEL, i * CELL_SIZE);
			this.ctx.stroke();
		}
	},

	draw() {
		this.ctx.setFillStyle('#0b1020');
		this.ctx.fillRect(0, 0, BOARD_PIXEL, BOARD_PIXEL);
		this.drawGrid();
		this.snake.forEach(part => this.drawCell(part.x, part.y, '#34d399'));
		this.drawCell(this.food.x, this.food.y, '#f87171');
		this.ctx.draw();
	},

	onReady() {
		// keyboard for devtools; on real device use touch controls below
		wx.onKeyboardHeightChange(() => {});
	},

	onUnload() {
		this.onPause();
	},

	onTouchStart(e) {
		this.touchStart = e.changedTouches[0];
	},

	onTouchEnd(e) {
		const end = e.changedTouches[0];
		const dx = end.pageX - this.touchStart.pageX;
		const dy = end.pageY - this.touchStart.pageY;
		if (Math.abs(dx) < 20 && Math.abs(dy) < 20) return;
		if (Math.abs(dx) > Math.abs(dy)) {
			if (dx > 0 && this.direction !== 'left') this.pendingDirection = 'right';
			if (dx < 0 && this.direction !== 'right') this.pendingDirection = 'left';
		} else {
			if (dy > 0 && this.direction !== 'up') this.pendingDirection = 'down';
			if (dy < 0 && this.direction !== 'down') this.pendingDirection = 'up';
		}
	}
});