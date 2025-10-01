import { PlaybackStrategy } from './PlaybackStrategy.js';

export class SequentialStrategy extends PlaybackStrategy {
  
  nextTrack(playlist) {
    const nextIndex = playlist.currentIndex + 1;
    if (nextIndex >= playlist.getLength()) {
      return 0;
    }
    return nextIndex;
  }

  previousTrack(playlist) {
    const prevIndex = playlist.currentIndex - 1;
    if (prevIndex < 0) {
      return playlist.getLength() - 1;
    }
    return prevIndex;
  }
}