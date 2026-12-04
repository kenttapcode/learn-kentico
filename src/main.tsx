import { createRoot } from 'react-dom/client'
import { HashRouter, Routes, Route } from 'react-router-dom'
import { loadManifest } from './services/content/manifest'
import { Shell } from './layouts/Shell'
import { CourseHome, Roadmap, Missing } from './pages/Course'
import { LessonPage } from './pages/Lesson'
import { AsyncView } from './components/AsyncView'
import { ProgressProvider } from './services/progress/context'
import { loadActivities } from './services/content/activities'
import { ExerciseCenter } from './features/exercises/Center'
import { QuizCenter } from './features/quiz/Center'
import { Backup } from './features/backup/Backup'
import { Search, KnowledgeEntry } from './features/search/Search'
import './styles.css'
import './study.css'

createRoot(document.getElementById('root')!).render(
  <HashRouter>
    <AsyncView load={loadManifest}>
      {(m) => (
        <ProgressProvider course={m.course}>
          <Routes>
            <Route element={<Shell m={m} />}>
              <Route index element={<CourseHome m={m} />} />
              <Route path="roadmap" element={<Roadmap m={m} />} />
              <Route path="lesson/:id" element={<LessonPage m={m} />} />
              <Route
                path="exercises"
                element={
                  <AsyncView load={loadActivities}>
                    {(a) => <ExerciseCenter m={m} a={a} />}
                  </AsyncView>
                }
              />
              <Route
                path="quizzes"
                element={
                  <AsyncView load={loadActivities}>
                    {(a) => <QuizCenter a={a} />}
                  </AsyncView>
                }
              />
              <Route path="backup" element={<Backup m={m} />} />
              <Route path="search" element={<Search />} />
              <Route
                path="knowledge"
                element={
                  <AsyncView load={loadActivities}>
                    {(a) => <KnowledgeEntry known={a.knowledgeIds} />}
                  </AsyncView>
                }
              />
              <Route path="*" element={<Missing />} />
            </Route>
          </Routes>
        </ProgressProvider>
      )}
    </AsyncView>
  </HashRouter>,
)
