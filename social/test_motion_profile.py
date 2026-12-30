import unittest

from motion_profile import renderer_for


class MotionProfileTests(unittest.TestCase):
    def test_both_hooks_use_the_same_design(self):
        for variant in ("A", "B"):
            for key in ("format", "episode_format"):
                self.assertEqual(renderer_for("new-story", {
                    key: "Crypto News", "target_duration_seconds": 60,
                    "experiment_variant": variant,
                }), "drack-motion")

    def test_other_formats_keep_existing_renderer(self):
        for name, kind, duration, profile in (
            ("black-intellisense", "Crypto News", 60, "legacy"),
            ("faq", "Crypto FAQ", 35, "legacy"),
            ("other", "Crypto News", 32, "v3"),
            ("archive", None, None, "legacy"),
        ):
            self.assertEqual(renderer_for(name, {
                "episode_format": kind, "target_duration_seconds": duration,
                "production_profile": profile,
            }), "remotion")
