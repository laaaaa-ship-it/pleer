export class Renderer {
    constructor(root, player) {
      this.root = root;
      this.player = player;
      
      this.createUI();
      this.bindEvents();
    }
  
    createUI() {
      const playerElement = document.createElement('div');
      playerElement.className = 'audio-player';

      const trackInfo = this.createTrackInfo();

      const progressSection = this.createProgressSection();

      const controls = this.createControls();
      
      const volumeSection = this.createVolumeSection();
      
      const strategySection = this.createStrategySection();
      
      const trackList = this.createTrackList();

      playerElement.appendChild(trackInfo);
      playerElement.appendChild(progressSection);
      playerElement.appendChild(controls);
      playerElement.appendChild(volumeSection);
      playerElement.appendChild(strategySection);
      playerElement.appendChild(trackList);
  
      this.root.appendChild(playerElement);
      
      this.renderTrackList();
    }
  
    createTrackInfo() {
      const trackInfo = document.createElement('div');
      trackInfo.className = 'track-info';
      
      this.trackTitle = document.createElement('div');
      this.trackTitle.className = 'track-title';
      this.trackTitle.textContent = 'Выберите трек';
      
      this.trackArtist = document.createElement('div');
      this.trackArtist.className = 'track-artist';
      this.trackArtist.textContent = '';
      
      trackInfo.appendChild(this.trackTitle);
      trackInfo.appendChild(this.trackArtist);
      
      return trackInfo;
    }
  
    createProgressSection() {
      const container = document.createElement('div');
      container.className = 'progress-container';
      
      this.progressBar = document.createElement('input');
      this.progressBar.type = 'range';
      this.progressBar.className = 'progress-bar';
      this.progressBar.min = 0;
      this.progressBar.max = 100;
      this.progressBar.value = 0;
      
      this.timeDisplay = document.createElement('div');
      this.timeDisplay.className = 'time-display';
      this.timeDisplay.textContent = '0:00 / 0:00';
  
      container.appendChild(this.progressBar);
      container.appendChild(this.timeDisplay);
      
      return container;
    }
  
    createControls() {
      const controls = document.createElement('div');
      controls.className = 'controls';
  
      this.prevButton = this.createButton('⏮', 'prev');
      this.playButton = this.createButton('▶', 'play');
      this.nextButton = this.createButton('⏭', 'next');
  
      controls.appendChild(this.prevButton);
      controls.appendChild(this.playButton);
      controls.appendChild(this.nextButton);
  
      return controls;
    }
  
    createVolumeSection() {
      const container = document.createElement('div');
      container.className = 'volume-container';
      
      this.muteButton = this.createButton('🔊', 'mute');
      
      this.volumeSlider = document.createElement('input');
      this.volumeSlider.type = 'range';
      this.volumeSlider.className = 'volume-slider';
      this.volumeSlider.min = 0;
      this.volumeSlider.max = 100;
      this.volumeSlider.value = 100;
      
      container.appendChild(this.muteButton);
      container.appendChild(this.volumeSlider);
      
      return container;
    }

    createStrategySection() {
      const container = document.createElement('div');
      container.className = 'strategy-container';
      
      this.sequentialButton = this.createButton('По порядку', 'strategy');
      this.shuffleButton = this.createButton('Перемешать', 'strategy');
      this.repeatButton = this.createButton('Повторять', 'strategy');
      
      container.appendChild(this.sequentialButton);
      container.appendChild(this.shuffleButton);
      container.appendChild(this.repeatButton);
      
      return container;
    }
  
    createTrackList() {
      const container = document.createElement('div');
      container.className = 'track-list-container';
      
      const title = document.createElement('h3');
      title.textContent = 'Список треков';
      container.appendChild(title);
      
      this.trackList = document.createElement('div');
      this.trackList.className = 'track-list';
      container.appendChild(this.trackList);
      
      return container;
    }
  
    createButton(text, className) {
      const button = document.createElement('button');
      button.className = `btn ${className}`;
      button.textContent = text;
      return button;
    }
  
    bindEvents() {
      this.playButton.addEventListener('click', () => {
        this.player.toggle();
      });
      
      this.prevButton.addEventListener('click', () => {
        this.player.previous();
      });
      
      this.nextButton.addEventListener('click', () => {
        this.player.next();
      });
      
      this.muteButton.addEventListener('click', () => {
        this.player.toggleMute();
        this.muteButton.textContent = this.player.getIsMuted() ? '🔇' : '🔊';
      });

      this.progressBar.addEventListener('input', (event) => {
        const percent = event.target.value;
        const time = (percent / 100) * (this.player.getDuration() || 0);
        this.player.seek(time);
      });

      this.volumeSlider.addEventListener('input', (event) => {
        this.player.setVolume(event.target.value / 100);
      });
  
      this.sequentialButton.addEventListener('click', () => {
        import('../strategies/SequentialStrategy.js').then(module => {
          this.player.setStrategy(new module.SequentialStrategy());
        });
      });
      
      this.shuffleButton.addEventListener('click', () => {
        import('../strategies/ShuffleStrategy.js').then(module => {
          this.player.setStrategy(new module.ShuffleStrategy());
        });
      });
      
      this.repeatButton.addEventListener('click', () => {
        import('../strategies/RepeatOneStrategy.js').then(module => {
          this.player.setStrategy(new module.RepeatOneStrategy());
        });
      });
  
      this.player.addEventListener('play', () => this.updatePlayButton());
      this.player.addEventListener('pause', () => this.updatePlayButton());
      this.player.addEventListener('timeupdate', (event) => this.updateProgress(event.detail));
      this.player.addEventListener('trackchange', (event) => this.updateTrackInfo(event.detail.track));
    }

    updatePlayButton() {
      this.playButton.textContent = this.player.getIsPlaying() ? '⏸' : '▶';
    }
  
    updateProgress({ currentTime, duration }) {
      if (duration) {
        const percent = (currentTime / duration) * 100;
        this.progressBar.value = percent;
        this.timeDisplay.textContent = `${this.formatTime(currentTime)} / ${this.formatTime(duration)}`;
      }
    }

    updateTrackInfo(track) {
      this.trackTitle.textContent = track.getTitle();
      this.trackArtist.textContent = track.getArtist();
      this.renderTrackList(); 
    }

    formatTime(seconds) {
      if (!seconds || isNaN(seconds)) return '0:00';
      const minutes = Math.floor(seconds / 60);
      const secs = Math.floor(seconds % 60);
      return `${minutes}:${secs.toString().padStart(2, '0')}`;
    }

    renderTrackList() {

      this.trackList.innerHTML = '';
      
      const tracks = this.player.playlist.getTracks();
      const currentIndex = this.player.playlist.currentIndex;

      tracks.forEach((track, index) => {
        const trackElement = document.createElement('div');
        trackElement.className = `track-item ${index === currentIndex ? 'active' : ''}`;

        trackElement.innerHTML = `
          <span class="track-number">${index + 1}.</span>
          <span class="track-name">${track.getTitle()}</span>
          <span class="track-artist">${track.getArtist()}</span>
        `;

        trackElement.addEventListener('click', () => {
          this.player.selectTrack(index);
        });
  
        this.trackList.appendChild(trackElement);
      });
    }
  }