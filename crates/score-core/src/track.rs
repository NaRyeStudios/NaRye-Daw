/// Represents a musical track within a song version.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Track {
    pub id: String,
    pub version_id: String,
    pub name: String,
    pub instrument: String,
}

impl Track {
    pub fn new(
        id: impl Into<String>,
        version_id: impl Into<String>,
        name: impl Into<String>,
        instrument: impl Into<String>,
    ) -> Self {
        Self {
            id: id.into(),
            version_id: version_id.into(),
            name: name.into(),
            instrument: instrument.into(),
        }
    }
}
