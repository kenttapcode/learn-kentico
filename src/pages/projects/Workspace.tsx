import { useCallback } from 'react'
import { Link, Navigate, NavLink, useParams } from 'react-router-dom'
import { AsyncView } from '../../components/AsyncView'
import { asset, read } from '../../services/content/lesson'
import { useProgress, useStore } from '../../services/progress/context'
import type { Manifest, Milestone, ProjectSummary } from '../../types/content'
import { usePageTitle } from '../Course'

const loadProjects = (s: AbortSignal) =>
  read<ProjectSummary[]>('project-index', s)
const projectPath = (id: string) => '/projects/' + id

function Checklist({
  project,
  zipPath,
}: {
  project: Milestone
  zipPath: (path: string) => string
}) {
  const store = useStore()
  const checked = useProgress().data.milestoneChecks[project.id] ?? []
  const total = project.checklist.filter((item) =>
    checked.includes(item.id),
  ).length
  return (
    <fieldset className="project-checklist">
      <legend>Checklist tự kiểm</legend>
      <p role="status">
        {total}/{project.checklist.length} tiêu chí đã tự kiểm
      </p>
      {project.checklist.map((item) => (
        <div key={item.id} className="project-check">
          <label>
            <input
              type="checkbox"
              checked={checked.includes(item.id)}
              onChange={(event) => {
                const selected = event.target.checked
                store.update((p) => {
                  const previous = p.milestoneChecks[project.id] ?? []
                  const next = previous.filter((id) => id !== item.id)
                  if (selected) next.push(item.id)
                  return {
                    ...p,
                    milestoneChecks: {
                      ...p.milestoneChecks,
                      [project.id]: next,
                    },
                  }
                })
              }}
            />
            <span>{item.criterion}</span>
          </label>
          {item.lessonId && (
            <Link to={'/lesson/' + item.lessonId}>
              {item.lessonId.toUpperCase()}
            </Link>
          )}
          {item.source && <code>{zipPath(item.source)}</code>}
        </div>
      ))}
    </fieldset>
  )
}

function MilestoneContent({
  project,
  summary,
  m,
}: {
  project: Milestone
  summary: ProjectSummary
  m: Manifest
}) {
  const lessons = m.days.filter(
    (day) => day.weekId === project.weekId && day.payload,
  )
  const download = summary.labDirectory
    ? asset('labs/' + summary.assessmentId + '.zip')
    : undefined
  const zipPath = (path: string) =>
    summary.labDirectory ? path.slice(summary.labDirectory.length + 1) : path
  usePageTitle(project.title)
  return (
    <article className="reference-content">
      <h1 tabIndex={-1}>{project.title}</h1>
      <h2>Yêu cầu</h2>
      <ul>
        {project.requirements.map((value) => (
          <li key={value}>{value}</li>
        ))}
      </ul>
      <h2>User stories</h2>
      <ul>
        {project.stories.map((value) => (
          <li key={value}>{value}</li>
        ))}
      </ul>
      <h2>Starter</h2>
      {download ? (
        <p>
          <a className="primary" href={download} download>
            Tải ZIP thực hành
          </a>
        </p>
      ) : (
        <p>Gói thực hành đang được chuẩn bị.</p>
      )}
      <p>
        Mở <code>{zipPath(project.starter)}/</code> để bắt đầu.
      </p>
      <h2>Hướng dẫn triển khai</h2>
      <ol>
        {project.guide.map((value) => (
          <li key={value}>{value}</li>
        ))}
      </ol>
      <h3>Công việc</h3>
      <ul>
        {project.tasks.map((value) => (
          <li key={value}>{value}</li>
        ))}
      </ul>
      <h2>Bài học liên quan</h2>
      <ul>
        {lessons.map((day) => (
          <li key={day.id}>
            <Link to={'/lesson/' + day.id}>
              {day.id.toUpperCase()} · {day.title}
            </Link>
          </li>
        ))}
      </ul>
      <Checklist project={project} zipPath={zipPath} />
      <h2>Bằng chứng lab</h2>
      <ul>
        {project.evidence.map((value) => (
          <li key={value}>{value}</li>
        ))}
      </ul>
      <details className="reference-panel">
        <summary>Lời giải tham chiếu</summary>
        <p>
          Mở <code>{zipPath(project.referenceSolution)}/</code> sau khi tự kiểm
          checklist.
        </p>
        {download && (
          <a href={download} download>
            Tải ZIP chứa lời giải
          </a>
        )}
      </details>
    </article>
  )
}

function ProjectList({
  projects,
  m,
}: {
  projects: ProjectSummary[]
  m: Manifest
}) {
  const { id } = useParams()
  const load = useCallback(
    (s: AbortSignal) => read<Milestone>('projects/' + id, s),
    [id],
  )
  const index = projects.findIndex((project) => project.id === id)
  const current = projects[index]

  if (!id && projects[0])
    return <Navigate to={projectPath(projects[0].id)} replace />
  return (
    <div className="container workbench">
      <nav className="reference-nav" aria-label="Tám milestone">
        {projects.map((p) => (
          <NavLink key={p.id} to={projectPath(p.id)} title={p.title}>
            {p.id.toUpperCase()}
          </NavLink>
        ))}
      </nav>
      {current ? (
        <>
          <AsyncView key={current.id} load={load}>
            {(project) => (
              <MilestoneContent project={project} summary={current} m={m} />
            )}
          </AsyncView>
          <nav className="reference-nav" aria-label="Chuyển milestone">
            {projects[index - 1] && (
              <Link to={projectPath(projects[index - 1].id)}>
                Trước đó · {projects[index - 1].id.toUpperCase()}
              </Link>
            )}
            {projects[index + 1] && (
              <Link to={projectPath(projects[index + 1].id)}>
                Tiếp theo · {projects[index + 1].id.toUpperCase()}
              </Link>
            )}
          </nav>
        </>
      ) : (
        <MissingProject empty={!projects.length} />
      )}
    </div>
  )
}

function MissingProject({ empty }: { empty: boolean }) {
  usePageTitle('Dự án')
  return (
    <>
      <h1 tabIndex={-1}>Corporate Website CMS</h1>
      <p>
        {empty
          ? 'Các milestone đang được chuẩn bị.'
          : 'Chọn một milestone trong danh sách.'}
      </p>
    </>
  )
}

export function Workspace({ m }: { m: Manifest }) {
  return (
    <AsyncView load={loadProjects}>
      {(projects) => <ProjectList projects={projects} m={m} />}
    </AsyncView>
  )
}
