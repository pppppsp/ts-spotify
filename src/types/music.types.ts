export type TId = string
export type ImageUrl = string

export interface IBase {
  id: TId
  createdAt: string
  updatedAt: string
};

export interface IArtist extends IBase {
  name: string
  image: ImageUrl
  isVerified: boolean
}

export interface ITrack extends IBase {
  artist: IArtist
  title: string
  duration: number
  isPublished: boolean
  audioUrl: string
}
