export class PlaybackStrategy {

    nextTrack(playlist) {
      throw new Error('Нужно реализовать метод nextTrack');
    }
  
    previousTrack(playlist) {
      throw new Error('Нужно реализовать метод previousTrack');
    }
  
    getName() {
      return this.constructor.name.toLowerCase().replace('strategy', '');
    }
  }