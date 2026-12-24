import { Navigate, Route, Routes } from 'react-router'
import { AppLayout } from './components/layout/AppLayout'
import { AboutPage } from './pages/AboutPage'
import { BlogArticlePage } from './pages/BlogArticlePage'
import { BlogPage } from './pages/BlogPage'
import { EstimatePage } from './pages/EstimatePage'
import { HomePage } from './pages/HomePage'
import { WorkCategoryPage } from './pages/WorkCategoryPage'
import { WorkPage } from './pages/WorkPage'
import { workCategories } from './data/work'

/** Route table shared by the browser app and the build-time prerenderer. */
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="work" element={<WorkPage />} />
        {workCategories.map((c) => (
          <Route key={c.slug} path={`work/${c.slug}`} element={<WorkCategoryPage category={c} />} />
        ))}
        <Route path="about" element={<AboutPage />} />
        <Route path="estimate" element={<EstimatePage />} />
        <Route path="blog" element={<BlogPage />} />
        <Route path="blog/:slug" element={<BlogArticlePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
