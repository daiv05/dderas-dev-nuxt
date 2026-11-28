/**
 * Composable para manejar la lógica del blog
 * Diseñado para trabajar con @nuxt/content v3 + i18n
 */

import type { Collections } from '@nuxt/content'

export interface BlogPost {
  slug?: string
  title: string
  date: string
  order?: number
  lastmod?: string
  author?: string
  tags?: string[]
  summary?: string
  seoTitle?: string
  seoDescription?: string
  image?: string
  id?: string
  path?: string
}

interface AdjacentPosts {
  prev: BlogPost | null
  next: BlogPost | null
}

export function useBlog() {
  const { locale } = useI18n()

  const getPostIdentifier = (post: BlogPost): string => {
    return post.slug || post.id || ''
  }

  const toTimestamp = (value?: string): number => {
    if (!value) return 0
    const parsed = Date.parse(value)
    return Number.isNaN(parsed) ? 0 : parsed
  }

  const sortPostsByDateDesc = (posts: BlogPost[]): BlogPost[] => {
    return [...posts].sort((a, b) => {
      // Priorizar orden numérico si existe (mayor a menor, ej: 3, 2, 1...)
      if (a.order !== undefined || b.order !== undefined) {
        if (a.order === undefined) return 1;
        if (b.order === undefined) return -1;
        return b.order - a.order;
      }
      
      // Fallback a ordenar por fecha descendiente (más recientes primero)
      return toTimestamp(b.date) - toTimestamp(a.date)
    })
  }

  /**
   * Obtiene el nombre de la collection basado en el idioma actual
   */
  const getCollectionName = (): keyof Collections => {
    return `content_${locale.value}` as keyof Collections
  }

  /**
   * Obtiene todos los posts del blog filtrados por idioma actual
   * Retorna directamente la promesa para ser usada con useAsyncData
   */
  const getPosts = async (): Promise<BlogPost[]> => {
    const collection = getCollectionName()
    const posts = await queryCollection(collection).all()
    return sortPostsByDateDesc(posts as BlogPost[])
  }

  /**
   * Obtiene un post específico por slug
   * Retorna directamente la promesa para ser usada con useAsyncData
   */
  const getPost = async (slug: string): Promise<BlogPost | null> => {
    const collection = getCollectionName()
    
    try {
      // Buscar por slug en el frontmatter
      const posts = await queryCollection(collection).all()
      const post = posts.find((p: BlogPost) => p.slug === slug || p.id === slug)
      
      if (post) return post
      
      // Fallback al idioma por defecto si no existe en el actual
      if (locale.value !== 'en') {
        const enPosts = await queryCollection('content_en').all()
        return enPosts.find((p: BlogPost) => p.slug === slug || p.id === slug) || null
      }
      
      return null
    } catch (error) {
      console.error('Error fetching post:', error)
      return null
    }
  }

  /**
   * Obtiene los posts adyacentes al post actual dentro del idioma activo.
   * El orden se basa en fecha descendente (más reciente primero).
   */
  const getAdjacentPosts = async (slug: string): Promise<AdjacentPosts> => {
    const posts = sortPostsByDateDesc(await getPosts())
    const index = posts.findIndex((p) => getPostIdentifier(p) === slug)

    if (index === -1) {
      return { prev: null, next: null }
    }

    return {
      prev: posts[index + 1] || null,
      next: posts[index - 1] || null,
    }
  }

  /**
   * Busca el post equivalente en otro idioma
   * Con el nuevo enfoque, el mismo slug existe en ambos idiomas
   */
  const findEquivalentPost = async (
    currentPath: string,
    toLocale: string
  ): Promise<BlogPost | null> => {
    const targetCollection = `content_${toLocale}` as keyof Collections
    return await queryCollection(targetCollection).path(currentPath).first()
  }

  /**
   * Obtiene los posts más recientes (limitado a N posts)
   * Retorna directamente la promesa para ser usada con useAsyncData
   */
  const getRecentPosts = async (limit = 5): Promise<BlogPost[]> => {
    const posts = await getPosts()
    return posts.slice(0, limit)
  }

  /**
   * Obtiene posts por tag
   * Retorna directamente la promesa para ser usada con useAsyncData
   */
  const getPostsByTag = async (tag: string): Promise<BlogPost[]> => {
    const posts = await getPosts()
    return posts.filter(post => post.tags?.some(t => t.toLowerCase().includes(tag.toLowerCase())))
  }

  /**
   * Obtiene todos los tags únicos de los posts
   */
  const getAllTags = async (): Promise<string[]> => {
    const posts = await getPosts()
    const tagsSet = new Set<string>()
    
    posts.forEach(post => {
      post.tags?.forEach(tag => tagsSet.add(tag))
    })
    
    return Array.from(tagsSet).sort((a, b) => a.localeCompare(b))
  }

  return {
    getPosts,
    getPost,
    getAdjacentPosts,
    findEquivalentPost,
    getRecentPosts,
    getPostsByTag,
    getAllTags
  }
}
