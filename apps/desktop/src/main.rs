use score_core::ScoreProject;

fn main() {
    let project = ScoreProject::new("narye-score-demo", "NaRye Score");
    println!("NaRye Score project: {}", project.title);
}
