"""Select the renderer without changing publication slots or the A/B treatment."""


def renderer_for(episode, meta):
    news = meta.get("format", meta.get("episode_format")) == "Crypto News"
    if (episode != "black-intellisense" and news
            and meta.get("production_profile", "legacy") == "legacy"
            and meta.get("target_duration_seconds") == 60):
        return "drack-motion"
    return "remotion"
