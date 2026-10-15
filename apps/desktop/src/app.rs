/// Core desktop application state for NaRye Score.
pub struct NaRyeScoreApp {
    pub project_id: String,
}

impl NaRyeScoreApp {
    pub fn new(project_id: impl Into<String>) -> Self {
        Self {
            project_id: project_id.into(),
        }
    }
}
