"""Edge-case validation tests for /api/leaderboard (data sanity)."""
import os

import pytest
import requests
from dotenv import dotenv_values

frontend_env = dotenv_values("/app/frontend/.env")
base_url = os.environ.get("REACT_APP_BACKEND_URL") or frontend_env.get("REACT_APP_BACKEND_URL")
if not base_url:
    raise RuntimeError("REACT_APP_BACKEND_URL missing")
BASE_URL = base_url.rstrip("/")


@pytest.fixture(scope="module")
def api_client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


def payload(**over):
    p = {
        "agent_name": "TEST_EDGE",
        "wpm": 50,
        "accuracy": 99.0,
        "performance": 60,
        "errors": 0,
        "avenger": "Hawkeye",
        "avenger_id": "hawkeye",
        "duration": 15,
    }
    p.update(over)
    return p


class TestEdgeValidation:
    def test_negative_wpm_rejected(self, api_client):
        r = api_client.post(f"{BASE_URL}/api/leaderboard", json=payload(wpm=-40))
        # No ge=0 constraint currently -> documents actual behaviour
        assert r.status_code in (200, 422), r.text
        if r.status_code == 200:
            pytest.fail("Negative wpm accepted (no validation constraint)")

    def test_accuracy_above_100_rejected(self, api_client):
        r = api_client.post(f"{BASE_URL}/api/leaderboard", json=payload(accuracy=5000.0))
        assert r.status_code in (200, 422), r.text
        if r.status_code == 200:
            pytest.fail("accuracy > 100 accepted (no validation constraint)")

    def test_unknown_extra_field_ignored(self, api_client):
        r = api_client.post(f"{BASE_URL}/api/leaderboard", json=payload(hacked=True))
        assert r.status_code == 200
        assert "hacked" not in r.json()

    def test_get_returns_no_mongo_id(self, api_client):
        r = api_client.get(f"{BASE_URL}/api/leaderboard?limit=25")
        assert r.status_code == 200
        data = r.json()
        assert isinstance(data, list)
        for e in data:
            assert "_id" not in e
            assert set(["id", "agent_name", "wpm", "accuracy", "performance",
                        "errors", "avenger", "avenger_id", "duration",
                        "created_at"]).issubset(e.keys())
