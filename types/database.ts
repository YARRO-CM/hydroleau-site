export interface Profile {
    id: string
    full_name: string
    bio?: string
    title?: string
    location?: string
    avatar_url?: string
    cover_image_url?: string
    skills?: string[]
    experience?: Experience[]
    education?: Education[]
    created_at: string
    updated_at: string
}

export interface Experience {
    title: string
    company: string
    location?: string
    startDate: string
    endDate?: string
    current?: boolean
    description?: string
}

export interface Education {
    school: string
    degree: string
    field?: string
    startYear: string
    endYear?: string
    description?: string
}

export interface Connection {
    id: string
    requester_id: string
    receiver_id: string
    status: 'pending' | 'accepted' | 'rejected'
    created_at: string
}

export interface Post {
    id: string
    author_id: string
    content: string
    media_urls?: string[]
    type: 'article' | 'post' | 'project'
    created_at: string
    updated_at: string
    author?: Profile
    likes_count?: number
    comments_count?: number
    is_liked?: boolean
}

export interface Like {
    id: string
    user_id: string
    post_id: string
    created_at: string
}

export interface Comment {
    id: string
    post_id: string
    author_id: string
    content: string
    created_at: string
    author?: Profile
}
