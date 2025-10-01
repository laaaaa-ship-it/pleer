import { PlaybackStrategy } from './PlaybackStrategy.js';

export class ShuffleStrategy extends PlaybackStrategy {
  constructor() {
    super();
    this.playedTracks = new Set();
  }

  nextTrack(playlist) {
    const totalTracks = playlist.getLength();
    if (this.playedTracks.size >= totalTracks) {
      this.playedTracks.clear();
    }

    const availableIndices = [];
    for (let i = 0; i < totalTracks; i++) {
      if (!this.playedTracks.has(i)) {
        availableIndices.push(i);
      }
    }

    if (availableIndices.length === 0) {
      return playlist.currentIndex;
    }


    const randomIndex = Math.floor(Math.random() * availableIndices.length);
    const nextTrackIndex = availableIndices[randomIndex];
    this.playedTracks.add(nextTrackIndex);
    
    return nextTrackIndex;
  }

  previousTrack(playlist) {
    return playlist.currentIndex;
  }
}