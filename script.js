class SeesawSimulation {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.canvas.width = 600;
        this.canvas.height = 300;
        
        this.plankLength = 400;
        this.plankWidth = 20;
        this.centerX = 300;
        this.centerY = 150;
        this.angle = 0;
        this.targetAngle = 0;
        this.objects = [];
        this.nextWeight = Math.floor(Math.random() * 10) + 1;
        this.isPaused = false;
        this.audioContext = null;
        
        this.leftWeightEl = document.getElementById('leftWeight');
        this.rightWeightEl = document.getElementById('rightWeight');
        this.tiltAngleEl = document.getElementById('tiltAngle');
        this.nextWeightEl = document.getElementById('nextWeight');
        this.logContainer = document.getElementById('logContainer');
        this.resetBtn = document.getElementById('resetBtn');
        this.pauseBtn = document.getElementById('pauseBtn');
        this.pauseText = document.getElementById('pauseText');
        this.scaleIndicator = document.getElementById('scaleIndicator');
        
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {}
        
        this.loadState();
        this.setupEvents();
        this.draw();
        this.animate();
    }
    
    playSound(freq, dur, vol) {
        if (!this.audioContext) return;
        vol = vol || 0.3;
        try {
            if (this.audioContext.state === 'suspended') this.audioContext.resume();
            var osc = this.audioContext.createOscillator();
            var gain = this.audioContext.createGain();
            osc.connect(gain);
            gain.connect(this.audioContext.destination);
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(vol, this.audioContext.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + dur);
            osc.start();
            osc.stop(this.audioContext.currentTime + dur);
        } catch (e) {}
    }
    
    setupEvents() {
        var self = this;
        this.canvas.addEventListener('click', function(e) {
            if (self.isPaused) return;
            var rect = self.canvas.getBoundingClientRect();
            self.handleClick(e.clientX - rect.left, e.clientY - rect.top);
        });
        this.resetBtn.addEventListener('click', function() {
            self.reset();
        });
        this.pauseBtn.addEventListener('click', function() {
            self.togglePause();
        });
    }
    
    togglePause() {
        this.isPaused = !this.isPaused;
        if (this.isPaused) {
            this.pauseBtn.classList.add('paused');
            this.pauseText.textContent = 'Resume';
            this.pauseBtn.querySelector('.pause-icon').textContent = '▶';
        } else {
            this.pauseBtn.classList.remove('paused');
            this.pauseText.textContent = 'Pause';
            this.pauseBtn.querySelector('.pause-icon').textContent = '⏸';
            this.animate();
        }
    }
    
    handleClick(x, y) {
        var dx = x - this.centerX;
        var dy = y - this.centerY;
        var a = (-this.angle * Math.PI) / 180;
        var rx = dx * Math.cos(a) - dy * Math.sin(a);
        var ry = dx * Math.sin(a) + dy * Math.cos(a);
        
        if (Math.abs(rx) <= 200 && Math.abs(ry) <= 50) {
            var side = rx < 0 ? 'left' : 'right';
            this.addObject(this.nextWeight, side, Math.abs(rx));
            this.nextWeight = Math.floor(Math.random() * 10) + 1;
            this.updateUI();
        }
    }
    
    addObject(weight, side, dist) {
        this.objects.push({
            weight: weight,
            distance: dist,
            side: side,
            isAnimating: true,
            progress: 0,
            started: false,
            delay: 0,
            startY: -80,
            targetY: -35,
            y: -80
        });
        
        this.playSound(300 * ((11 - weight) / 10), 0.1, 0.2);
        this.calculateBalance();
        this.saveState();
        this.updateUI();
        this.addLog(weight, side, dist);
    }
    
    calculateBalance() {
        var leftT = 0;
        var rightT = 0;
        for (var i = 0; i < this.objects.length; i++) {
            var obj = this.objects[i];
            var t = obj.weight * obj.distance;
            if (obj.side === 'left') {
                leftT += t;
            } else {
                rightT += t;
            }
        }
        this.targetAngle = Math.max(-30, Math.min(30, (rightT - leftT) / 10));
    }
    
    animate() {
        if (this.isPaused) return;
        
        this.angle += (this.targetAngle - this.angle) * 0.12;
        
        for (var i = 0; i < this.objects.length; i++) {
            var obj = this.objects[i];
            if (obj.isAnimating) {
                if (!obj.started) {
                    obj.delay += 0.02;
                    if (obj.delay >= 0.15) obj.started = true;
                    continue;
                }
                obj.progress += 0.05;
                if (obj.progress >= 1) {
                    obj.isAnimating = false;
                    obj.y = obj.targetY;
                } else {
                    var eased = 1 - Math.pow(1 - obj.progress, 3);
                    obj.y = obj.startY + (obj.targetY - obj.startY) * eased;
                }
            }
        }
        
        if (Math.abs(this.targetAngle - this.angle) < 0.1 && Math.abs(this.targetAngle) < 2) {
            if (Math.random() < 0.01) this.playSound(440, 0.15, 0.15);
        }
        
        this.draw();
        var self = this;
        requestAnimationFrame(function() {
            self.animate();
        });
    }
    
    draw() {
        this.ctx.clearRect(0, 0, 600, 300);
        this.ctx.save();
        this.ctx.translate(this.centerX, this.centerY);
        this.ctx.rotate((this.angle * Math.PI) / 180);
        
        this.ctx.fillStyle = '#8B4513';
        this.ctx.strokeStyle = '#654321';
        this.ctx.lineWidth = 2;
        this.ctx.fillRect(-200, -10, 400, 20);
        this.ctx.strokeRect(-200, -10, 400, 20);
        
        for (var i = 0; i < this.objects.length; i++) {
            var obj = this.objects[i];
            var x = obj.side === 'left' ? -obj.distance : obj.distance;
            var y = obj.isAnimating ? obj.y : obj.targetY;
            var r = 15 + obj.weight * 2;
            var hue = obj.weight <= 5 ? 30 : 120;
            var scale = 1;
            if (obj.isAnimating && obj.progress > 0.8) {
                scale = 1 + 0.1 * Math.sin(((obj.progress - 0.8) / 0.2) * Math.PI);
            }
            this.ctx.save();
            this.ctx.translate(x, y);
            this.ctx.scale(scale, scale);
            this.ctx.fillStyle = 'hsl(' + hue + ', 70%, 50%)';
            this.ctx.strokeStyle = 'hsl(' + hue + ', 70%, 30%)';
            this.ctx.lineWidth = 2;
            this.ctx.beginPath();
            this.ctx.arc(0, 0, r, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.stroke();
            this.ctx.fillStyle = 'white';
            this.ctx.font = 'bold 12px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText(obj.weight + 'kg', 0, 0);
            this.ctx.restore();
        }
        
        this.ctx.restore();
        
        this.ctx.fillStyle = '#1e3a8a';
        this.ctx.strokeStyle = '#1e40af';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        this.ctx.moveTo(this.centerX, this.centerY - 15);
        this.ctx.lineTo(this.centerX - 15, this.centerY + 15);
        this.ctx.lineTo(this.centerX + 15, this.centerY + 15);
        this.ctx.closePath();
        this.ctx.fill();
        this.ctx.stroke();
    }
    
    updateUI() {
        var leftW = 0;
        var rightW = 0;
        for (var i = 0; i < this.objects.length; i++) {
            if (this.objects[i].side === 'left') {
                leftW += this.objects[i].weight;
            } else {
                rightW += this.objects[i].weight;
            }
        }
        this.leftWeightEl.textContent = leftW.toFixed(1) + ' kg';
        this.rightWeightEl.textContent = rightW.toFixed(1) + ' kg';
        this.tiltAngleEl.textContent = this.angle.toFixed(1) + '°';
        this.nextWeightEl.textContent = this.nextWeight + ' kg';
        this.scaleIndicator.style.left = ((this.nextWeight - 1) / 9 * 100) + '%';
    }
    
    addLog(weight, side, dist) {
        var entry = document.createElement('div');
        entry.className = 'log-entry';
        var icon = document.createElement('div');
        icon.className = 'log-icon';
        var text = document.createElement('span');
        text.textContent = weight + 'kg dropped on ' + side + ' side at ' + Math.round(dist) + 'px from center';
        entry.appendChild(icon);
        entry.appendChild(text);
        this.logContainer.insertBefore(entry, this.logContainer.firstChild);
        while (this.logContainer.children.length > 10) {
            this.logContainer.removeChild(this.logContainer.lastChild);
        }
    }
    
    reset() {
        this.objects = [];
        this.angle = 0;
        this.targetAngle = 0;
        this.nextWeight = Math.floor(Math.random() * 10) + 1;
        this.logContainer.innerHTML = '';
        this.saveState();
        this.updateUI();
        this.playSound(200, 0.2, 0.25);
    }
    
    saveState() {
        var objs = [];
        for (var i = 0; i < this.objects.length; i++) {
            objs.push({
                weight: this.objects[i].weight,
                distance: this.objects[i].distance,
                side: this.objects[i].side
            });
        }
        var logEntries = [];
        for (var i = 0; i < this.logContainer.children.length; i++) {
            logEntries.push({
                text: this.logContainer.children[i].querySelector('span').textContent
            });
        }
        localStorage.setItem('seesawState', JSON.stringify({
            objects: objs,
            angle: this.angle,
            targetAngle: this.targetAngle,
            nextWeight: this.nextWeight,
            logEntries: logEntries
        }));
    }
    
    loadState() {
        var saved = localStorage.getItem('seesawState');
        if (!saved) return;
        try {
            var state = JSON.parse(saved);
            this.objects = [];
            for (var i = 0; i < (state.objects || []).length; i++) {
                this.objects.push({
                    weight: state.objects[i].weight,
                    distance: state.objects[i].distance,
                    side: state.objects[i].side,
                    isAnimating: false,
                    progress: 1,
                    started: true,
                    delay: 0,
                    startY: -35,
                    targetY: -35,
                    y: -35
                });
            }
            this.angle = state.angle || 0;
            this.targetAngle = state.targetAngle || 0;
            this.nextWeight = state.nextWeight || Math.floor(Math.random() * 10) + 1;
            this.calculateBalance();
            if (state.logEntries && state.logEntries.length > 0) {
                this.logContainer.innerHTML = '';
                for (var i = state.logEntries.length - 1; i >= 0 && i >= state.logEntries.length - 10; i--) {
                    var entry = document.createElement('div');
                    entry.className = 'log-entry';
                    var icon = document.createElement('div');
                    icon.className = 'log-icon';
                    var text = document.createElement('span');
                    text.textContent = state.logEntries[i].text;
                    entry.appendChild(icon);
                    entry.appendChild(text);
                    this.logContainer.appendChild(entry);
                }
            }
        } catch (e) {
            console.error('Error loading state:', e);
        }
    }
}

document.addEventListener('DOMContentLoaded', function() {
    new SeesawSimulation('seesawCanvas');
});

