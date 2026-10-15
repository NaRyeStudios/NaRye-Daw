/// Represents an editable clip within a NaRye Score track.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Clip {
    pub id: String,
    pub track_id: String,
    pub name: String,
    pub start: u64,
    pub duration: u64,
}

impl Clip {
    pub fn new(
        id: impl Into<String>,
        track_id: impl Into<String>,
        name: impl Into<String>,
        start: u64,
        duration: u64,
    ) -> Self {
        Self {
            id: id.into(),
            track_id: track_id.into(),
            name: name.into(),
            start,
            duration,
        }
    }
}
