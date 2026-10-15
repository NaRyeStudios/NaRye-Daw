/// Represents a version of a song within NaRye Score.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct SongVersion {
    pub id: String,
    pub song_id: String,
    pub version_number: u32,
    pub title: String,
}

impl SongVersion {
    pub fn new(
        id: impl Into<String>,
        song_id: impl Into<String>,
        version_number: u32,
        title: impl Into<String>,
    ) -> Self {
        Self {
            id: id.into(),
            song_id: song_id.into(),
            version_number,
            title: title.into(),
        }
    }
}
