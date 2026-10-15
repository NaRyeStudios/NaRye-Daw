use crate::ScoreProject;

/// Creates a new NaRye Score project.
pub fn create_project(
    id: impl Into<String>,
    title: impl Into<String>,
) -> ScoreProject {
    ScoreProject::new(id, title)
}
