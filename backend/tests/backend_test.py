"""Backend API tests for AVENGERS: TYPING INITIATIVE (root + leaderboard)."""
import os
import uuid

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


def payload(name, wpm, accuracy=100.0, performance=80, errors=0,
            avenger="Iron Man", avenger_id="iron_man", duration=60):
    return {
        "agent_name": name,
        "wpm": wpm,
        "accuracy": accuracy,
        "performance": performance,
        "errors": errors,
        "avenger": avenger,
        "avenger_id": avenger_id,
        "duration": duration,
    }


# --- Root / health ---
class TestRoot:
    def test_root_online(self, api_client):
        r = api_client.get(f"{BASE_URL}/api/")
        assert r.status_code == 200
        assert "online" in r.json()["message"].lower()


# --- Leaderboard POST/GET ---
class TestLeaderboard:
    def test_submit_and_persist(self, api_client):
        tag = f"TEST_{uuid.uuid4().hex[:6]}"
        p = payload(tag, 91, 98.5, 88, 2, "Thor", "thor", 30)
        r = api_client.post(f"{BASE_URL}/api/leaderboard", json=p)
        assert r.status_code == 200, r.text
        d = r.json()
        assert isinstance(d["id"], str) and len(d["id"]) > 10
        assert d["created_at"]
        for k in ("agent_name", "wpm", "accuracy", "performance", "errors",
                  "avenger", "avenger_id", "duration"):
            assert d[k] == p[k], k
        assert "_id" not in d

        entries = api_client.get(f"{BASE_URL}/api/leaderboard?limit=100").json()
        assert any(e["id"] == d["id"] and e["agent_name"] == tag for e in entries)

    def test_sorted_desc_and_ranking(self, api_client):
        hi = f"TEST_HI_{uuid.uuid4().hex[:4]}"
        lo = f"TEST_LO_{uuid.uuid4().hex[:4]}"
        api_client.post(f"{BASE_URL}/api/leaderboard", json=payload(lo, 12))
        api_client.post(f"{BASE_URL}/api/leaderboard", json=payload(hi, 999))
        entries = api_client.get(f"{BASE_URL}/api/leaderboard?limit=100").json()
        wpms = [e["wpm"] for e in entries]
        assert wpms == sorted(wpms, reverse=True)
        names = [e["agent_name"] for e in entries]
        assert hi in names
        if lo in names:
            assert names.index(hi) < names.index(lo)

    def test_limit_clamped(self, api_client):
        big = api_client.get(f"{BASE_URL}/api/leaderboard?limit=1000")
        assert big.status_code == 200
        assert len(big.json()) <= 100
        one = api_client.get(f"{BASE_URL}/api/leaderboard?limit=1")
        assert one.status_code == 200 and len(one.json()) == 1
        zero = api_client.get(f"{BASE_URL}/api/leaderboard?limit=0")
        assert zero.status_code == 200 and len(zero.json()) == 1
        neg = api_client.get(f"{BASE_URL}/api/leaderboard?limit=-5")
        assert neg.status_code == 200 and len(neg.json()) == 1

    def test_empty_name_defaults(self, api_client):
        r = api_client.post(f"{BASE_URL}/api/leaderboard", json=payload("   ", 20))
        assert r.status_code == 200
        assert r.json()["agent_name"] == "Unknown Agent"

    def test_long_name_trimmed_to_24(self, api_client):
        r = api_client.post(f"{BASE_URL}/api/leaderboard",
                            json=payload("TEST_" + "A" * 60, 21))
        assert r.status_code == 200
        name = r.json()["agent_name"]
        assert len(name) == 24 and name.startswith("TEST_")

    def test_validation_missing_fields(self, api_client):
        r = api_client.post(f"{BASE_URL}/api/leaderboard",
                            json={"agent_name": "TEST_bad"})
        assert r.status_code == 422

    def test_validation_bad_types(self, api_client):
        p = payload("TEST_types", 10)
        p["wpm"] = "fast"
        r = api_client.post(f"{BASE_URL}/api/leaderboard", json=p)
        assert r.status_code == 422
