import type { IBase, ITrack, TId } from "./music.types";
import type { IPlaylist } from "./playlist.types";

export function updateTrack(trackId: TId, data: Partial< Omit<ITrack, keyof IBase>>): void {
    console.log(`update`)

}

interface IUser{
    name?:string
    age?:number
    city?:string
}


export type TUserProfile = Required<IUser>
export type TMainUserProfile = Pick<TUserProfile, 'name' | 'age'>

type TUserDictionary = Record<string, string>

export const userDict:TUserDictionary = {
    man: 'Муж',
    literally:'Буквально',
    obviously: 'Очевидно'
}

export type LockPlayList = Readonly<IPlaylist>

type TUpdateTrackResponse = Parameters<typeof updateTrack>

