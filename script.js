// LED Grid System
class LEDGrid {
    constructor(gridId, rows = 16, cols = 16) {
        this.gridId = gridId;
        this.rows = rows;
        this.cols = cols;
        this.leds = [];
        this.currentPattern = 'none';
        this.animationId = null;
        this.init();
    }

    init() {
        const gridElement = document.getElementById(this.gridId);
        gridElement.innerHTML = '';

        // Set grid template for text grid
        if (this.gridId === 'text-grid') {
            this.rows = 8;
            this.cols = 16;
            gridElement.style.gridTemplateColumns = `repeat(${this.cols}, 1fr)`;
        } else if (this.gridId === 'logo-grid') {
            this.rows = 5;
            this.cols = 10;
        }

        for (let i = 0; i < this.rows * this.cols; i++) {
            const led = document.createElement('div');
            led.className = 'led';
            led.dataset.index = i;
            led.addEventListener('click', () => this.toggleLED(i));
            gridElement.appendChild(led);
            this.leds.push({ element: led, active: false });
        }

        this.updateStats();
    }

    toggleLED(index) {
        this.leds[index].active = !this.leds[index].active;
        this.updateLED(index);
    }

    updateLED(index) {
        const led = this.leds[index];
        if (led.active) {
            led.element.classList.add('active');
            led.element.classList.remove('dimmed');
        } else {
            led.element.classList.remove('active');
            led.element.classList.remove('dimmed');
        }
    }

    setLED(index, active, dimmed = false) {
        if (index < 0 || index >= this.leds.length) return;
        
        this.leds[index].active = active;
        const led = this.leds[index];
        
        if (active) {
            led.element.classList.add('active');
            if (dimmed) {
                led.element.classList.add('dimmed');
            } else {
                led.element.classList.remove('dimmed');
            }
        } else {
            led.element.classList.remove('active');
            led.element.classList.remove('dimmed');
        }
    }

    clear() {
        this.leds.forEach((led, index) => {
            this.setLED(index, false);
        });
        this.currentPattern = 'none';
        this.updateStats();
    }

    getIndex(row, col) {
        return row * this.cols + col;
    }

    getActiveCount() {
        return this.leds.filter(led => led.active).length;
    }

    updateStats() {
        const activeCount = this.getActiveCount();
        const activeCountEl = document.getElementById('active-count');
        const patternEl = document.getElementById('current-pattern');
        
        if (activeCountEl) activeCountEl.textContent = activeCount;
        if (patternEl) patternEl.textContent = this.currentPattern.charAt(0).toUpperCase() + this.currentPattern.slice(1);
    }

    // Pattern: Pulse - center out wave
    playPulse() {
        this.clear();
        this.currentPattern = 'pulse';
        
        const centerRow = Math.floor(this.rows / 2);
        const centerCol = Math.floor(this.cols / 2);
        
        let distance = 0;
        const maxDistance = Math.max(centerRow, centerCol);
        
        const animate = () => {
            this.leds.forEach((led, index) => {
                const row = Math.floor(index / this.cols);
                const col = index % this.cols;
                const dist = Math.max(Math.abs(row - centerRow), Math.abs(col - centerCol));
                
                if (dist === distance) {
                    this.setLED(index, true);
                } else if (dist < distance && dist > distance - 2) {
                    this.setLED(index, true, true);
                } else {
                    this.setLED(index, false);
                }
            });
            
            distance++;
            this.updateStats();
            
            if (distance <= maxDistance) {
                this.animationId = setTimeout(animate, 80);
            } else {
                this.animationId = setTimeout(() => this.playPulse(), 500);
            }
        };
        
        animate();
    }

    // Pattern: Wave - horizontal wave motion
    playWave() {
        this.clear();
        this.currentPattern = 'wave';
        
        let offset = 0;
        const animate = () => {
            this.leds.forEach((led, index) => {
                const row = Math.floor(index / this.cols);
                const col = index % this.cols;
                const position = (col + offset) % this.cols;
                
                if (position < 3) {
                    this.setLED(index, true, position > 1);
                } else {
                    this.setLED(index, false);
                }
            });
            
            offset = (offset + 1) % this.cols;
            this.updateStats();
            this.animationId = setTimeout(animate, 100);
        };
        
        animate();
    }

    // Pattern: Spiral
    playSpiral() {
        this.clear();
        this.currentPattern = 'spiral';
        
        let frame = 0;
        const animate = () => {
            this.leds.forEach((led, index) => {
                this.setLED(index, false);
            });
            
            const centerRow = Math.floor(this.rows / 2);
            const centerCol = Math.floor(this.cols / 2);
            const maxRadius = Math.max(centerRow, centerCol);
            
            for (let i = 0; i < 12; i++) {
                const angle = (frame * 0.2 + (i * Math.PI * 2) / 12) % (Math.PI * 2);
                const radius = (i * maxRadius) / 12;
                
                const row = Math.round(centerRow + Math.sin(angle) * radius);
                const col = Math.round(centerCol + Math.cos(angle) * radius);
                
                if (row >= 0 && row < this.rows && col >= 0 && col < this.cols) {
                    this.setLED(this.getIndex(row, col), true);
                }
            }
            
            frame++;
            this.updateStats();
            this.animationId = setTimeout(animate, 60);
        };
        
        animate();
    }

    // Pattern: Random
    playRandom() {
        this.clear();
        this.currentPattern = 'random';
        
        const animate = () => {
            this.leds.forEach((led, index) => {
                const isActive = Math.random() > 0.6;
                this.setLED(index, isActive, isActive && Math.random() > 0.5);
            });
            
            this.updateStats();
            this.animationId = setTimeout(animate, 200);
        };
        
        animate();
    }

    // Pattern: Checkerboard
    playCheckerboard() {
        this.clear();
        this.currentPattern = 'checkerboard';
        
        let state = 0;
        const animate = () => {
            this.leds.forEach((led, index) => {
                const row = Math.floor(index / this.cols);
                const col = index % this.cols;
                const isChecked = (row + col + state) % 2 === 0;
                this.setLED(index, isChecked);
            });
            
            state = (state + 1) % 2;
            this.updateStats();
            this.animationId = setTimeout(animate, 400);
        };
        
        animate();
    }

    stopAnimation() {
        if (this.animationId) {
            clearTimeout(this.animationId);
            this.animationId = null;
        }
    }

    playPattern(pattern) {
        this.stopAnimation();
        
        switch (pattern) {
            case 'pulse':
                this.playPulse();
                break;
            case 'wave':
                this.playWave();
                break;
            case 'spiral':
                this.playSpiral();
                break;
            case 'random':
                this.playRandom();
                break;
            case 'checkerboard':
                this.playCheckerboard();
                break;
            case 'clear':
                this.clear();
                break;
            default:
                this.clear();
        }
    }
}

// Font bitmap data - simple 5x5 characters
const FONT_DATA = {
    'A': [[0, 1, 1, 0, 0],
          [1, 0, 0, 1, 0],
          [1, 1, 1, 1, 0],
          [1, 0, 0, 1, 0],
          [1, 0, 0, 1, 0]],
    'B': [[1, 1, 1, 0, 0],
          [1, 0, 0, 1, 0],
          [1, 1, 1, 0, 0],
          [1, 0, 0, 1, 0],
          [1, 1, 1, 0, 0]],
    'C': [[0, 1, 1, 1, 0],
          [1, 0, 0, 0, 0],
          [1, 0, 0, 0, 0],
          [1, 0, 0, 0, 0],
          [0, 1, 1, 1, 0]],
    'D': [[1, 1, 1, 0, 0],
          [1, 0, 0, 1, 0],
          [1, 0, 0, 1, 0],
          [1, 0, 0, 1, 0],
          [1, 1, 1, 0, 0]],
    'E': [[1, 1, 1, 1, 0],
          [1, 0, 0, 0, 0],
          [1, 1, 1, 0, 0],
          [1, 0, 0, 0, 0],
          [1, 1, 1, 1, 0]],
    'F': [[1, 1, 1, 1, 0],
          [1, 0, 0, 0, 0],
          [1, 1, 1, 0, 0],
          [1, 0, 0, 0, 0],
          [1, 0, 0, 0, 0]],
    'G': [[0, 1, 1, 1, 0],
          [1, 0, 0, 0, 0],
          [1, 0, 1, 1, 0],
          [1, 0, 0, 1, 0],
          [0, 1, 1, 1, 0]],
    'H': [[1, 0, 0, 1, 0],
          [1, 0, 0, 1, 0],
          [1, 1, 1, 1, 0],
          [1, 0, 0, 1, 0],
          [1, 0, 0, 1, 0]],
    'I': [[1, 1, 1, 0, 0],
          [0, 1, 0, 0, 0],
          [0, 1, 0, 0, 0],
          [0, 1, 0, 0, 0],
          [1, 1, 1, 0, 0]],
    'J': [[1, 1, 1, 1, 0],
          [0, 0, 1, 0, 0],
          [0, 0, 1, 0, 0],
          [1, 0, 1, 0, 0],
          [0, 1, 1, 0, 0]],
    'K': [[1, 0, 0, 1, 0],
          [1, 0, 1, 0, 0],
          [1, 1, 0, 0, 0],
          [1, 0, 1, 0, 0],
          [1, 0, 0, 1, 0]],
    'L': [[1, 0, 0, 0, 0],
          [1, 0, 0, 0, 0],
          [1, 0, 0, 0, 0],
          [1, 0, 0, 0, 0],
          [1, 1, 1, 1, 0]],
    'M': [[1, 0, 0, 0, 1],
          [1, 1, 0, 1, 1],
          [1, 0, 1, 0, 1],
          [1, 0, 0, 0, 1],
          [1, 0, 0, 0, 1]],
    'N': [[1, 0, 0, 1, 0],
          [1, 1, 0, 1, 0],
          [1, 0, 1, 1, 0],
          [1, 0, 0, 1, 0],
          [1, 0, 0, 1, 0]],
    'O': [[0, 1, 1, 0, 0],
          [1, 0, 0, 1, 0],
          [1, 0, 0, 1, 0],
          [1, 0, 0, 1, 0],
          [0, 1, 1, 0, 0]],
    'P': [[1, 1, 1, 0, 0],
          [1, 0, 0, 1, 0],
          [1, 1, 1, 0, 0],
          [1, 0, 0, 0, 0],
          [1, 0, 0, 0, 0]],
    'Q': [[0, 1, 1, 0, 0],
          [1, 0, 0, 1, 0],
          [1, 0, 0, 1, 0],
          [1, 0, 1, 0, 0],
          [0, 1, 0, 1, 0]],
    'R': [[1, 1, 1, 0, 0],
          [1, 0, 0, 1, 0],
          [1, 1, 1, 0, 0],
          [1, 0, 1, 0, 0],
          [1, 0, 0, 1, 0]],
    'S': [[0, 1, 1, 1, 0],
          [1, 0, 0, 0, 0],
          [0, 1, 1, 0, 0],
          [0, 0, 0, 1, 0],
          [1, 1, 1, 0, 0]],
    'T': [[1, 1, 1, 1, 0],
          [0, 1, 0, 0, 0],
          [0, 1, 0, 0, 0],
          [0, 1, 0, 0, 0],
          [0, 1, 0, 0, 0]],
    'U': [[1, 0, 0, 1, 0],
          [1, 0, 0, 1, 0],
          [1, 0, 0, 1, 0],
          [1, 0, 0, 1, 0],
          [0, 1, 1, 0, 0]],
    'V': [[1, 0, 0, 1, 0],
          [1, 0, 0, 1, 0],
          [1, 0, 0, 1, 0],
          [0, 1, 0, 1, 0],
          [0, 0, 1, 0, 0]],
    'W': [[1, 0, 0, 0, 1],
          [1, 0, 0, 0, 1],
          [1, 0, 1, 0, 1],
          [1, 1, 0, 1, 1],
          [1, 0, 0, 0, 1]],
    'X': [[1, 0, 0, 1, 0],
          [0, 1, 0, 1, 0],
          [0, 0, 1, 0, 0],
          [0, 1, 0, 1, 0],
          [1, 0, 0, 1, 0]],
    'Y': [[1, 0, 0, 1, 0],
          [0, 1, 0, 1, 0],
          [0, 0, 1, 0, 0],
          [0, 0, 1, 0, 0],
          [0, 0, 1, 0, 0]],
    'Z': [[1, 1, 1, 1, 0],
          [0, 0, 0, 1, 0],
          [0, 0, 1, 0, 0],
          [0, 1, 0, 0, 0],
          [1, 1, 1, 1, 0]],
    ' ': [[0, 0, 0, 0, 0],
          [0, 0, 0, 0, 0],
          [0, 0, 0, 0, 0],
          [0, 0, 0, 0, 0],
          [0, 0, 0, 0, 0]],
    '0': [[0, 1, 1, 0, 0],
          [1, 0, 0, 1, 0],
          [1, 0, 0, 1, 0],
          [1, 0, 0, 1, 0],
          [0, 1, 1, 0, 0]],
    '1': [[0, 1, 0, 0, 0],
          [1, 1, 0, 0, 0],
          [0, 1, 0, 0, 0],
          [0, 1, 0, 0, 0],
          [1, 1, 1, 0, 0]],
    '2': [[0, 1, 1, 0, 0],
          [1, 0, 0, 1, 0],
          [0, 0, 1, 0, 0],
          [0, 1, 0, 0, 0],
          [1, 1, 1, 1, 0]],
    '3': [[1, 1, 1, 0, 0],
          [0, 0, 0, 1, 0],
          [0, 1, 1, 0, 0],
          [0, 0, 0, 1, 0],
          [1, 1, 1, 0, 0]],
    '4': [[1, 0, 0, 1, 0],
          [1, 0, 0, 1, 0],
          [1, 1, 1, 1, 0],
          [0, 0, 0, 1, 0],
          [0, 0, 0, 1, 0]],
    '5': [[1, 1, 1, 1, 0],
          [1, 0, 0, 0, 0],
          [1, 1, 1, 0, 0],
          [0, 0, 0, 1, 0],
          [1, 1, 1, 0, 0]],
    '6': [[0, 1, 1, 0, 0],
          [1, 0, 0, 0, 0],
          [1, 1, 1, 0, 0],
          [1, 0, 0, 1, 0],
          [0, 1, 1, 0, 0]],
    '7': [[1, 1, 1, 1, 0],
          [0, 0, 0, 1, 0],
          [0, 0, 1, 0, 0],
          [0, 1, 0, 0, 0],
          [0, 1, 0, 0, 0]],
    '8': [[0, 1, 1, 0, 0],
          [1, 0, 0, 1, 0],
          [0, 1, 1, 0, 0],
          [1, 0, 0, 1, 0],
          [0, 1, 1, 0, 0]],
    '9': [[0, 1, 1, 0, 0],
          [1, 0, 0, 1, 0],
          [0, 1, 1, 1, 0],
          [0, 0, 0, 1, 0],
          [0, 1, 1, 0, 0]],
};

// Text Renderer
function renderText(textGrid, text) {
    textGrid.clear();
    
    text = text.toUpperCase().slice(0, 8);
    
    const charWidth = 5;
    const charHeight = 5;
    const spacing = 1;
    
    let colOffset = 0;
    
    for (let i = 0; i < text.length; i++) {
        const char = text[i];
        const charData = FONT_DATA[char] || FONT_DATA[' '];
        
        // Render character bitmap
        for (let row = 0; row < charHeight; row++) {
            for (let col = 0; col < charWidth; col++) {
                if (charData[row] && charData[row][col]) {
                    const ledIndex = textGrid.getIndex(row, colOffset + col);
                    textGrid.setLED(ledIndex, true);
                }
            }
        }
        
        colOffset += charWidth + spacing;
        
        if (colOffset > textGrid.cols) break;
    }
    
    textGrid.updateStats();
}

// Logo rendering
function renderLogo(logoGrid) {
    logoGrid.clear();
    
    // Simple "E" logo in top left
    const ePattern = [
        [1, 1, 1, 0, 0, 0, 0, 0, 0, 0],
        [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [1, 1, 1, 0, 0, 0, 0, 0, 0, 0],
        [1, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        [1, 1, 1, 0, 0, 0, 0, 0, 0, 0]
    ];
    
    for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 10; col++) {
            if (ePattern[row] && ePattern[row][col]) {
                const ledIndex = logoGrid.getIndex(row, col);
                logoGrid.setLED(ledIndex, true);
            }
        }
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    // Create grid instances
    const mainGrid = new LEDGrid('main-grid', 16, 16);
    const textGrid = new LEDGrid('text-grid', 8, 16);
    const logoGrid = new LEDGrid('logo-grid', 5, 10);
    
    // Render initial logo
    renderLogo(logoGrid);
    
    // Setup control buttons
    const controlButtons = document.querySelectorAll('.control-btn');
    controlButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            controlButtons.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            
            const pattern = e.target.dataset.pattern;
            mainGrid.playPattern(pattern);
        });
    });
    
    // Setup text rendering
    const renderTextBtn = document.getElementById('render-text-btn');
    const textInput = document.getElementById('text-input');
    
    renderTextBtn.addEventListener('click', () => {
        renderText(textGrid, textInput.value);
    });
    
    textInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            renderText(textGrid, textInput.value);
        }
    });
    
    // Play initial pattern
    mainGrid.playPulse();
    controlButtons[0].classList.add('active');
});
