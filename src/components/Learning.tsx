import type { ReactNode } from "react";
import type { Recommendation } from "../lib/scoring";
import type { Content, CourseLink, Family, TaskChange } from "../types";

/**
 * Where to learn it: a hint and a link. The learning itself happens in VERBUND's learning offer
 * or at the provider, never inside this tool.
 */
export function CourseLinks({ courses }: { courses?: CourseLink[] }) {
  if (!courses?.length) return null;
  return (
    <ul className="courses">
      {courses.map((course) => (
        <li key={course.title}>
          {course.url ? (
            <a href={course.url} target="_blank" rel="noreferrer">
              {course.title}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : (
            <span className="course-own">{course.title}</span>
          )}
          <span className="sub">
            {course.provider} · {course.format}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Measures that fit a person's gaps, each with what it builds and where to start. */
export function Recommendations({ list, empty }: { list: Recommendation[]; empty: string }) {
  if (list.length === 0) return <p className="empty">{empty}</p>;
  return (
    <ul className="rows">
      {list.map(({ measure, closes }) => (
        <li key={measure.id} className="row static idea">
          <span className="row-main">
            <strong>{measure.title}</strong>
            <span className="sub">
              Builds: {closes.map((row) => row.competency.name).join(", ")}. {measure.description}
            </span>
            <CourseLinks courses={measure.courses} />
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Mode of the framework that a kind of change stands for, for tasks that are not written in the framework format. */
const MODE_OF: Record<TaskChange["change"], string> = { automated: "automate", augmented: "augment", new: "new", stable: "human-led" };

/** How AI changes a task in one horizon, in the words of the framework. */
export function ModeChip({ content, id }: { content: Content; id?: string }) {
  const mode = content.modes.find((m) => m.id === id);
  if (!mode) return <span className="muted">–</span>;
  return (
    <span className={`mode ${mode.id}`} title={mode.short}>
      {mode.name}
    </span>
  );
}

/** Explains the modes once per table. */
export function ModeLegend({ content }: { content: Content }) {
  return (
    <p className="legend small">
      {content.modes.map((m) => (
        <span key={m.id}>
          <span className={`mode ${m.id}`}>{m.name}</span> {m.short}
        </span>
      ))}
    </p>
  );
}

/** True if the job family profile is written in the format of the framework: a mode per horizon and a required future skill. */
export const inFrameworkFormat = (family: Family) => (family.tasks ?? []).some((task) => task.near !== undefined);

/**
 * The tasks of a job family and how they change. A profile in the format of the framework shows the mode in
 * 2026–27 and in 2030 and the required future skill; a draft profile shows the task today and in 2030 in a sentence each.
 */
export function TaskTable({ content, family, needs = true }: { content: Content; family: Family; needs?: boolean }) {
  const tasks = family.tasks ?? [];
  const name = (id: string) => content.competencies.find((c) => c.id === id)?.name ?? id;
  const level = (value: number) => content.levels.find((l) => l.value === value)?.name ?? "";
  const framework = inFrameworkFormat(family);
  const needsCell = (task: TaskChange) => (
    <td>
      <ul className="needs">
        {Object.entries(task.needs2030).map(([id, value]) => (
          <li key={id}>
            {name(id)} <span className="lvl" title={level(value)}>{value}</span>
          </li>
        ))}
      </ul>
    </td>
  );

  if (framework)
    return (
      <>
        <div className="table-wrap">
          <table className="table tasks shift">
            <thead>
              <tr>
                <th>Task / skill area</th>
                <th>{content.taskHorizons[0]}</th>
                <th>{content.taskHorizons[1]}</th>
                <th>Required future skill</th>
                {needs && <th>Needs in 2030</th>}
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id}>
                  <td>
                    <strong>{task.task}</strong>
                    {task.role && (
                      <span className="sub">
                        <span className="chip role">Role: {task.role}</span>
                      </span>
                    )}
                  </td>
                  <td>
                    <ModeChip content={content} id={task.near} />
                  </td>
                  <td>
                    <ModeChip content={content} id={task.far ?? MODE_OF[task.change]} />
                  </td>
                  <td>{task.skill ?? (task.source ? <span className="muted">From the job description “{task.source}”</span> : task.future)}</td>
                  {needs && needsCell(task)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ModeLegend content={content} />
      </>
    );

  return (
    <div className="table-wrap">
      <table className="table tasks">
        <thead>
          <tr>
            <th>Task</th>
            <th>Today</th>
            <th>In 2030</th>
            {needs && <th>Needs in 2030</th>}
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td>
                <strong>{task.task}</strong>
                <span className="sub">
                  <ModeChip content={content} id={MODE_OF[task.change]} />
                  {task.role && <span className="chip role">Role: {task.role}</span>}
                </span>
              </td>
              <td>{task.source ? <span className="muted">From the job description “{task.source}”</span> : task.today}</td>
              <td>{task.future}</td>
              {needs && needsCell(task)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The lists of a job family profile in the framework: emerging competencies, human competencies, role evolution. */
export function FamilyOutlook({ family }: { family: Family }) {
  const lists = [
    { title: "Emerging AI-related competencies", items: family.emerging },
    { title: "Human competencies gaining relevance", items: family.human },
    { title: "Potential role evolution", items: family.roles },
  ].filter((list) => list.items && list.items.length > 0);
  if (lists.length === 0) return null;
  return (
    <div className="grid-3">
      {lists.map((list) => (
        <section key={list.title} className="card">
          <header className="card-head">
            <h2>{list.title}</h2>
          </header>
          <ul className="ticks">
            {list.items?.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

/** Marks figures that rest on invented people: the logic is real, the result is not a finding about VERBUND. */
export function SimNote({ children }: { children?: ReactNode }) {
  return (
    <p className="callout sim">
      <strong>Simulated.</strong> {children ?? "The people and ratings behind these figures are invented. They show how the analysis works, not where VERBUND stands."}
    </p>
  );
}
