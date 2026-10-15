pub mod song;
pub mod version;
pub mod track;
pub mod clip;
pub mod asset;
pub mod project;
/// The core representation of a NaRye Score project.
///
/// This is intentionally small at the foundation stage.
/// The project model will expand as the Score Core develops.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ScoreProject {
    pub id: String,
    pub title: String,
}

impl ScoreProject {
    pub fn new(id: impl Into<String>, title: impl Into<String>) -> Self {
        Self {
            id: id.into(),
            title: title.into(),
        }
    }
}
