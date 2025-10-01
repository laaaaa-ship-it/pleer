export class Track {
    constructor (id, title, artist, url, duration){
        this.id = id
        this.title = title
        this.artist = artist
        this.url = url
        this.duration = duration
    }

    getId(){return this.id}
    getTitle(){return this.title}
    getArtist(){return this.artist}
    getUrl(){return this.url}
    getDuration(){return this.duration}

    setDuration(){return this.duration = duration};
}