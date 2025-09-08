import type { IBase, ITrack } from "./music.types"

type ExtractArrayType<T> = T extends (infer U)[] ? U : never

export type TrackType = ExtractArrayType<ITrack[]>

type Getters<T> = {
    [K in keyof T as `get${Capitalize<string & K>}`]: () =>T[K]
}


type TrackGetters = Getters<Omit<ITrack, keyof IBase>>
