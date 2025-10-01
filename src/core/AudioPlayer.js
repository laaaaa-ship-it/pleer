import { SequentialStrategy } from '../strategies/SequentialStrategy.js';

export class AudioPlayer extends EventTarget {
  constructor({ playlist, strategy }) {
    super();
    
    this.audioElement = new Audio();
    this.playlist = playlist;
    this.strategy = strategy || new SequentialStrategy();
    this.isPlaying = false;
    this.volume = 1;
    this.isMuted = false;

    this.setupAudioEvents();
  }

  setupAudioEvents() {
    this.audioElement.addEventListener('loadedmetadata', () => {
      if (this.playlist.getCurrentTrack()) {
        this.playlist.getCurrentTrack().setDuration(this.audioElement.duration);
      }
    });

    this.audioElement.addEventListener('timeupdate', () => {
      this.dispatchEvent(new CustomEvent('timeupdate', {
        detail: {
          currentTime: this.audioElement.currentTime,
          duration: this.audioElement.duration
        }
      }));
    });

    this.audioElement.addEventListener('ended', () => {
      this.next(); 
    });

    this.audioElement.addEventListener('play', () => {
      this.isPlaying = true;
      this.dispatchEvent(new CustomEvent('play'));
    });

    this.audioElement.addEventListener('pause', () => {
      this.isPlaying = false;
      this.dispatchEvent(new CustomEvent('pause'));
    });
  }

  loadCurrentTrack() {
    const currentTrack = this.playlist.getCurrentTrack();
    if (!currentTrack) return;

    this.audioElement.src = currentTrack.getUrl();
    this.audioElement.load();
    
    this.dispatchEvent(new CustomEvent('trackchange', {
      detail: { track: currentTrack }
    }));
  }


  play() {
    if (!this.playlist.getCurrentTrack()) return;
    this.audioElement.play();
  }

  pause() {
    this.audioElement.pause();
  }

  toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  next() {
    if (!this.playlist || !this.strategy) return;

    const nextIndex = this.strategy.nextTrack(this.playlist);
    this.playlist.setCurrentIndex(nextIndex);
    this.loadCurrentTrack();
    
    if (this.isPlaying) {
      this.play();
    }
  }

  previous() {
    if (!this.playlist || !this.strategy) return;

    const prevIndex = this.strategy.previousTrack(this.playlist);
    this.playlist.setCurrentIndex(prevIndex);
    this.loadCurrentTrack();

    if (this.isPlaying) {
      this.play();
    }
  }

  seek(time) {
    if (this.audioElement.duration) {
      this.audioElement.currentTime = time;
    }
  }

  setVolume(newVolume) {
    this.volume = Math.max(0, Math.min(1, newVolume));
    this.audioElement.volume = this.volume;
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    this.audioElement.muted = this.isMuted;
  }

  selectTrack(index) {
    if (this.playlist && index >= 0 && index < this.playlist.getLength()) {
      this.playlist.setCurrentIndex(index);
      this.loadCurrentTrack();
      
      if (this.isPlaying) {
        this.play();
      }
    }
  }

  setStrategy(newStrategy) {
    this.strategy = newStrategy;
    this.dispatchEvent(new CustomEvent('strategychange'));
  }

  getCurrentTime() { return this.audioElement.currentTime; }
  getDuration() { return this.audioElement.duration; }
  getIsPlaying() { return this.isPlaying; }
  getVolume() { return this.volume; }
  getIsMuted() { return this.isMuted; }
  getCurrentTrack() { return this.playlist.getCurrentTrack(); }
  getStrategy() { return this.strategy; }
}