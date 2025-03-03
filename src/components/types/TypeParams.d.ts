export type Params = Promise<{ pages: string }>;

export type DontShowNotFoundONSpecifiedPages = {
    dontShowNotFound: boolean
}

export interface PageSlug {
    slug: string
}