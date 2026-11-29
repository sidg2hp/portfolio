import test from "node:test";
import assert from "node:assert/strict";
import { rankBM25, optimizationTrajectory, objective } from "./experiments";
import { caseStudies } from "../content/showcase";
test("BM25 ranks a rare capability above an unrelated document", () => {
  const hits = rankBM25("pthreads", [
    { id: "proxy", text: "Concurrent proxy C POSIX pthreads" },
    { id: "model", text: "Model PyTorch gradient descent" },
  ]);
  assert.deepEqual(
    hits.map((hit) => hit.id),
    ["proxy"],
  );
  assert.ok(hits[0].score > 0);
});
test("empty queries, unknown terms and empty corpora have no matches", () => {
  assert.deepEqual(rankBM25("", [{ id: "one", text: "retrieval" }]), []);
  assert.deepEqual(
    rankBM25("nonexistent", [{ id: "one", text: "retrieval" }]),
    [],
  );
  assert.deepEqual(rankBM25("retrieval", []), []);
});
test("project evidence search finds the actual systems project", () => {
  const docs = caseStudies.map((p) => ({
    id: p.id,
    text: [p.description, p.approach, ...p.stack].join(" "),
  }));
  assert.equal(rankBM25("POSIX pthreads", docs)[0].id, "netsentinel");
});
test("a stable learning rate decreases this objective at every step", () => {
  const points = optimizationTrajectory(0.18);
  assert.equal(points.length, 25);
  for (let i = 1; i < points.length; i++)
    assert.ok(points[i].loss < points[i - 1].loss);
  assert.ok(points.at(-1)!.loss < 0.001);
});
test("oversized learning rate diverges; exact y update vanishes at eta=.25", () => {
  const points = optimizationTrajectory(0.65);
  assert.ok(points.at(-1)!.loss > points[0].loss * 100);
  assert.equal(optimizationTrajectory(0.25, 1)[1].y, 0);
  assert.equal(objective(0, 0), 0);
});
test("invalid experiment parameters are rejected", () => {
  assert.throws(() => optimizationTrajectory(NaN), RangeError);
  assert.throws(() => optimizationTrajectory(0), RangeError);
  assert.throws(() => optimizationTrajectory(0.2, -1), RangeError);
});
