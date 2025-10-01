import { PlaybackStrategy } from './PlaybackStrategy.js';

export class RepeatOneStrategy extends PlaybackStrategy {
  
  nextTrack(playlist) {
    return playlist.currentIndex;
  }

  previousTrack(playlist) {
    return playlist.currentIndex;
  }
}