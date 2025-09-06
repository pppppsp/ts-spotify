import type { ITrack, IBase, ImageUrl } from "./music.types";

export interface IOwner {
  id: string
  diplayName: string
  isPremium: boolean
}

export interface IPlaylist extends IBase {
  name: string
  description?: string
  tracks: ITrack[]
  coverImage: ImageUrl
  owner: IOwner
  isPublic: boolean
  followers: number
}
