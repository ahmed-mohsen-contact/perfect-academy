import { Layout } from './components/layout/Layout'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { posts } from './lib/posts'

export const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      {
        path: 'blog',
        lazy: async () => {
          const mod = await import('./pages/Blog')
          return { Component: mod.Blog }
        },
      },
      {
        path: 'blog/:slug',
        lazy: async () => {
          const mod = await import('./pages/BlogPost')
          return { Component: mod.BlogPost }
        },
        getStaticPaths: () => posts.map((post) => `blog/${post.slug}`),
      },
      { path: '404', element: <NotFound /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]

export default routes
