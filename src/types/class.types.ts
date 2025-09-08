import type { ITrack } from "./music.types"
import type { IPlayerState } from "./player.types"
import { Howl } from "howler"

export class SpotifyPlayer {
    private audio: Howl | null = null
    private state: IPlayerState

    constructor(){
        this.state = {
            currentTrack: null,
            queue:[],
            history:[],
            isPlaying:false,
            volum: 0.7,
            currentTime:0,
            repeatMode: 'off',
            isShuffling:false
        }
    }

    play(track?:ITrack): void {
        if(track) { 
            this.loadTrack(track)
        }
        this.audio?.play()
        this.state.isPlaying = true
    }


    private loadTrack(track: ITrack): void {
        this.audio = new Howl({
            src:[track.audioUrl],
            volume: this.state.volum
        })
        this.state.currentTrack = track
    }

    seek(time:number): void { 
        this.audio?.seek(time)
    }
}