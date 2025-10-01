export class Playlist{
     constructor(tracks = []) {
    this.tracks = tracks;
    this.itIndex = 0;
  }

  getTracks() { return this.tracks; }
  getitTrack() { return this.tracks[this.itIndex]; }
  getLength() { return this.tracks.length; }

  setitById(id) {
 
    for (let i = 0; i < this.tracks.length; i++) {
      if (this.tracks[i].id === id) {
        this.itIndex = i;
        break;
      }
    }
  }

  setitIndex(index) {

    if (index >= 0 && index < this.tracks.length) {
      this.itIndex = index;
    }
  }


  addTrack(track) {
    this.tracks.push(track);
  }
}
