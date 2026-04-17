"use client";

import { useMemo, useState } from "react";

type Stage = "서류" | "과제" | "1차면접" | "최종면접" | "합격";

type Job = {
  id: number;
  title: string;
  team: string;
  hiringManager: string;
  target: number;
  status: "채용중" | "보류" | "마감";
  applicants: number;
  openedAt: string;
  stageCounts: Record<Stage, number>;
};

type Candidate = {
  id: number;
  name: string;
  jobId: number;
  jobTitle: string;
  stage: Stage;
  score: number;
  source: string;
  owner: string;
  email: string;
  experience: string;
  memo: string;
  interviewDate: string;
};

const stages: Stage[] = ["서류", "과제", "1차면접", "최종면접", "합격"];

const initialJobs: Job[] = [
  {
    id: 1,
    title: "보안기술연구원",
    team: "R&D",
    hiringManager: "김민수",
    target: 3,
    status: "채용중",
    applicants: 48,
    openedAt: "2026-04-01",
    stageCounts: { 서류: 24, 과제: 10, "1차면접": 8, "최종면접": 4, 합격: 2 }
  },
  {
    id: 2,
    title: "프론트엔드 개발자",
    team: "플랫폼개발",
    hiringManager: "박지연",
    target: 2,
    status: "채용중",
    applicants: 31,
    openedAt: "2026-03-25",
    stageCounts: { 서류: 12, 과제: 8, "1차면접": 5, "최종면접": 2, 합격: 1 }
  },
  {
    id: 3,
    title: "프로덕트 디자이너",
    team: "Product",
    hiringManager: "이서윤",
    target: 1,
    status: "보류",
    applicants: 18,
    openedAt: "2026-04-10",
    stageCounts: { 서류: 9, 과제: 4, "1차면접": 2, "최종면접": 1, 합격: 0 }
  }
];

const initialCandidates: Candidate[] = [
  {
    id: 101,
    name: "최지훈",
    jobId: 1,
    jobTitle: "보안기술연구원",
    stage: "1차면접",
    score: 4.6,
    source: "학교 채용설명회",
    owner: "HR 김하나",
    email: "jihun.choi@example.com",
    experience: "ARM64 리버싱, Frida, Ghidra",
    memo: "실무 적합도 높음. 모바일 보안 이해도 좋음.",
    interviewDate: "2026-04-18 14:00"
  },
  {
    id: 102,
    name: "정유진",
    jobId: 1,
    jobTitle: "보안기술연구원",
    stage: "과제",
    score: 4.2,
    source: "채용 사이트",
    owner: "HR 김하나",
    email: "yujin.jung@example.com",
    experience: "Android Framework, Python",
    memo: "과제 제출 대기중",
    interviewDate: "-"
  },
  {
    id: 103,
    name: "한도윤",
    jobId: 2,
    jobTitle: "프론트엔드 개발자",
    stage: "최종면접",
    score: 4.8,
    source: "사내 추천",
    owner: "HR 이현주",
    email: "doyoon.han@example.com",
    experience: "React, Next.js, TypeScript",
    memo: "커뮤니케이션 우수. 오퍼 협의 가능성 높음.",
    interviewDate: "2026-04-19 11:00"
  },
  {
    id: 104,
    name: "김소라",
    jobId: 2,
    jobTitle: "프론트엔드 개발자",
    stage: "서류",
    score: 3.9,
    source: "LinkedIn",
    owner: "HR 이현주",
    email: "sora.kim@example.com",
    experience: "Vue, React, UI 시스템",
    memo: "포트폴리오 강점 있음",
    interviewDate: "-"
  },
  {
    id: 105,
    name: "박태성",
    jobId: 1,
    jobTitle: "보안기술연구원",
    stage: "합격",
    score: 4.9,
    source: "헤드헌터",
    owner: "HR 김하나",
    email: "taesung.park@example.com",
    experience: "Kernel 분석, 취약점 연구",
    memo: "오퍼 발송 완료",
    interviewDate: "-"
  },
  {
    id: 106,
    name: "이가은",
    jobId: 3,
    jobTitle: "프로덕트 디자이너",
    stage: "서류",
    score: 4.0,
    source: "Behance",
    owner: "HR 장유나",
    email: "gaeun.lee@example.com",
    experience: "UX 리서치, 프로토타이핑",
    memo: "포지션 보류 중",
    interviewDate: "-"
  }
];

function StatCard({ title, value, hint }: { title: string; value: string | number; hint: string }) {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-soft">
      <p className="text-sm text-slate-500">{title}</p>
      <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
      <p className="mt-2 text-xs text-slate-500">{hint}</p>
    </div>
  );
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl bg-white p-5 shadow-soft">
      <h2 className="text-lg font-bold text-slate-900">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default function Page() {
  const [jobs, setJobs] = useState<Job[]>(initialJobs);
  const [candidates, setCandidates] = useState<Candidate[]>(initialCandidates);
  const [search, setSearch] = useState("");
  const [jobFilter, setJobFilter] = useState("all");
  const [activeTab, setActiveTab] = useState<"dashboard" | "pipeline" | "jobs">("dashboard");
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [showJobForm, setShowJobForm] = useState(false);
  const [newJob, setNewJob] = useState({ title: "", team: "", hiringManager: "", target: "1", status: "채용중" as Job["status"] });

  const filteredCandidates = useMemo(() => {
    return candidates.filter((candidate) => {
      const matchesSearch = [candidate.name, candidate.jobTitle, candidate.source, candidate.owner, candidate.experience]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchesJob = jobFilter === "all" || String(candidate.jobId) === jobFilter;
      return matchesSearch && matchesJob;
    });
  }, [candidates, search, jobFilter]);

  const totals = useMemo(() => {
    const totalApplicants = jobs.reduce((sum, job) => sum + job.applicants, 0);
    const totalOpenings = jobs.filter((job) => job.status === "채용중").length;
    const hired = jobs.reduce((sum, job) => sum + job.stageCounts["합격"], 0);
    return { totalApplicants, totalOpenings, hired, avgHireDays: 23 };
  }, [jobs]);

  const stageSummary = useMemo(() => {
    return stages.map((stage) => ({
      stage,
      count: jobs.reduce((sum, job) => sum + job.stageCounts[stage], 0)
    }));
  }, [jobs]);

  const urgentItems = useMemo(() => {
    return candidates.filter(
      (candidate) => candidate.stage.includes("면접") || candidate.memo.includes("대기") || candidate.memo.includes("오퍼")
    );
  }, [candidates]);

  const moveCandidate = (candidateId: number, direction: "prev" | "next") => {
    setCandidates((prev) =>
      prev.map((candidate) => {
        if (candidate.id !== candidateId) return candidate;
        const currentIndex = stages.indexOf(candidate.stage);
        const nextIndex = direction === "next" ? Math.min(currentIndex + 1, stages.length - 1) : Math.max(currentIndex - 1, 0);
        return { ...candidate, stage: stages[nextIndex] };
      })
    );
  };

  const createJob = () => {
    if (!newJob.title.trim() || !newJob.team.trim() || !newJob.hiringManager.trim()) return;
    const created: Job = {
      id: Date.now(),
      title: newJob.title,
      team: newJob.team,
      hiringManager: newJob.hiringManager,
      target: Number(newJob.target || "1"),
      status: newJob.status,
      applicants: 0,
      openedAt: new Date().toISOString().slice(0, 10),
      stageCounts: { 서류: 0, 과제: 0, "1차면접": 0, "최종면접": 0, 합격: 0 }
    };
    setJobs((prev) => [created, ...prev]);
    setNewJob({ title: "", team: "", hiringManager: "", target: "1", status: "채용중" });
    setShowJobForm(false);
    setActiveTab("jobs");
  };

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <section className="rounded-[28px] bg-slate-900 px-6 py-7 text-white shadow-soft">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm text-slate-300">Recruiting Operations Dashboard</p>
              <h1 className="mt-2 text-3xl font-bold">채용현황 관리 앱</h1>
              <p className="mt-2 text-sm text-slate-300">공고, 지원자, 평가 흐름을 한 화면에서 관리하는 HR용 Next.js 앱</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                className="rounded-2xl bg-white px-4 py-2 font-semibold text-slate-900"
                onClick={() => setShowJobForm((prev) => !prev)}
              >
                공고 추가
              </button>
              <button className="rounded-2xl border border-slate-500 px-4 py-2 font-semibold text-white">메일 템플릿</button>
            </div>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard title="진행 중 공고" value={totals.totalOpenings} hint="현재 채용중인 포지션 수" />
          <StatCard title="전체 지원자" value={totals.totalApplicants} hint="누적 지원자 수" />
          <StatCard title="최종 합격" value={totals.hired} hint="오퍼 또는 합격 완료 인원" />
          <StatCard title="평균 채용 기간" value={`${totals.avgHireDays}일`} hint="오픈부터 합격까지 평균" />
        </section>

        {showJobForm && (
          <SectionCard title="새 채용 공고 추가">
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
              <input
                className="rounded-2xl border border-slate-200 px-4 py-3"
                placeholder="공고명"
                value={newJob.title}
                onChange={(e) => setNewJob((prev) => ({ ...prev, title: e.target.value }))}
              />
              <input
                className="rounded-2xl border border-slate-200 px-4 py-3"
                placeholder="팀명"
                value={newJob.team}
                onChange={(e) => setNewJob((prev) => ({ ...prev, team: e.target.value }))}
              />
              <input
                className="rounded-2xl border border-slate-200 px-4 py-3"
                placeholder="채용담당자"
                value={newJob.hiringManager}
                onChange={(e) => setNewJob((prev) => ({ ...prev, hiringManager: e.target.value }))}
              />
              <input
                className="rounded-2xl border border-slate-200 px-4 py-3"
                type="number"
                min="1"
                placeholder="채용 목표"
                value={newJob.target}
                onChange={(e) => setNewJob((prev) => ({ ...prev, target: e.target.value }))}
              />
              <select
                className="rounded-2xl border border-slate-200 px-4 py-3"
                value={newJob.status}
                onChange={(e) => setNewJob((prev) => ({ ...prev, status: e.target.value as Job["status"] }))}
              >
                <option value="채용중">채용중</option>
                <option value="보류">보류</option>
                <option value="마감">마감</option>
              </select>
            </div>
            <div className="mt-4 flex gap-3">
              <button className="rounded-2xl bg-slate-900 px-4 py-2 font-semibold text-white" onClick={createJob}>
                저장
              </button>
              <button className="rounded-2xl border border-slate-200 px-4 py-2" onClick={() => setShowJobForm(false)}>
                취소
              </button>
            </div>
          </SectionCard>
        )}

        <section className="flex flex-wrap gap-3">
          <button
            className={`rounded-2xl px-4 py-2 font-semibold ${activeTab === "dashboard" ? "bg-slate-900 text-white" : "bg-white text-slate-700 shadow-soft"}`}
            onClick={() => setActiveTab("dashboard")}
          >
            대시보드
          </button>
          <button
            className={`rounded-2xl px-4 py-2 font-semibold ${activeTab === "pipeline" ? "bg-slate-900 text-white" : "bg-white text-slate-700 shadow-soft"}`}
            onClick={() => setActiveTab("pipeline")}
          >
            지원자 파이프라인
          </button>
          <button
            className={`rounded-2xl px-4 py-2 font-semibold ${activeTab === "jobs" ? "bg-slate-900 text-white" : "bg-white text-slate-700 shadow-soft"}`}
            onClick={() => setActiveTab("jobs")}
          >
            채용 공고
          </button>
        </section>

        {activeTab === "dashboard" && (
          <div className="grid gap-6 xl:grid-cols-3">
            <SectionCard title="공고별 채용 진행률">
              <div className="space-y-4">
                {jobs.map((job) => {
                  const progress = Math.min(100, Math.round((job.stageCounts["합격"] / Math.max(job.target, 1)) * 100));
                  return (
                    <div key={job.id} className="rounded-2xl border border-slate-100 p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-bold text-slate-900">{job.title}</p>
                          <p className="text-sm text-slate-500">{job.team} · 채용담당 {job.hiringManager}</p>
                        </div>
                        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">{job.status}</span>
                      </div>
                      <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-slate-900" style={{ width: `${progress}%` }} />
                      </div>
                      <div className="mt-2 flex items-center justify-between text-sm text-slate-600">
                        <span>충원 진행률</span>
                        <span>{job.stageCounts["합격"]} / {job.target}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </SectionCard>

            <SectionCard title="단계별 인원 분포">
              <div className="space-y-3">
                {stageSummary.map((item) => {
                  const max = Math.max(...stageSummary.map((stage) => stage.count), 1);
                  const width = Math.round((item.count / max) * 100);
                  return (
                    <div key={item.stage}>
                      <div className="mb-1 flex items-center justify-between text-sm">
                        <span>{item.stage}</span>
                        <span className="font-semibold">{item.count}</span>
                      </div>
                      <div className="h-3 overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-blue-500" style={{ width: `${width}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </SectionCard>

            <SectionCard title="우선 확인 필요">
              <div className="space-y-3">
                {urgentItems.slice(0, 5).map((item) => (
                  <div key={item.id} className="rounded-2xl bg-amber-50 p-4">
                    <p className="font-semibold text-slate-900">{item.name}</p>
                    <p className="mt-1 text-sm text-slate-600">{item.jobTitle} · {item.stage}</p>
                    <p className="mt-2 text-sm text-slate-500">{item.memo}</p>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>
        )}

        {activeTab === "pipeline" && (
          <div className="space-y-6">
            <SectionCard title="지원자 검색 및 필터">
              <div className="grid gap-3 md:grid-cols-[1fr_240px]">
                <input
                  className="rounded-2xl border border-slate-200 px-4 py-3"
                  placeholder="지원자, 포지션, 채널 검색"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                <select
                  className="rounded-2xl border border-slate-200 px-4 py-3"
                  value={jobFilter}
                  onChange={(e) => setJobFilter(e.target.value)}
                >
                  <option value="all">전체 공고</option>
                  {jobs.map((job) => (
                    <option key={job.id} value={String(job.id)}>
                      {job.title}
                    </option>
                  ))}
                </select>
              </div>
            </SectionCard>

            <div className="grid gap-4 xl:grid-cols-5">
              {stages.map((stage) => (
                <SectionCard key={stage} title={`${stage} (${filteredCandidates.filter((candidate) => candidate.stage === stage).length})`}>
                  <div className="space-y-3">
                    {filteredCandidates.filter((candidate) => candidate.stage === stage).map((candidate) => (
                      <div key={candidate.id} className="rounded-2xl border border-slate-100 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="font-semibold">{candidate.name}</p>
                            <p className="text-xs text-slate-500">{candidate.jobTitle}</p>
                          </div>
                          <span className="rounded-full bg-amber-50 px-2 py-1 text-xs font-bold text-amber-700">★ {candidate.score}</span>
                        </div>
                        <p className="mt-3 text-sm text-slate-600">{candidate.experience}</p>
                        <p className="mt-2 text-xs text-slate-500">{candidate.source} · {candidate.owner}</p>
                        <div className="mt-4 flex gap-2">
                          <button className="rounded-xl border border-slate-200 px-3 py-2 text-sm" onClick={() => moveCandidate(candidate.id, "prev")}>이전</button>
                          <button className="rounded-xl bg-slate-900 px-3 py-2 text-sm font-semibold text-white" onClick={() => moveCandidate(candidate.id, "next")}>다음</button>
                          <button className="rounded-xl border border-slate-200 px-3 py-2 text-sm" onClick={() => setSelectedCandidate(candidate)}>상세</button>
                        </div>
                      </div>
                    ))}
                    {filteredCandidates.filter((candidate) => candidate.stage === stage).length === 0 && (
                      <div className="rounded-2xl border border-dashed border-slate-200 p-5 text-center text-sm text-slate-400">지원자 없음</div>
                    )}
                  </div>
                </SectionCard>
              ))}
            </div>
          </div>
        )}

        {activeTab === "jobs" && (
          <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
            {jobs.map((job) => (
              <SectionCard key={job.id} title={job.title}>
                <p className="text-sm text-slate-500">{job.team} · 오픈일 {job.openedAt}</p>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs text-slate-500">지원자</p>
                    <p className="mt-1 text-2xl font-bold">{job.applicants}</p>
                  </div>
                  <div className="rounded-2xl bg-slate-50 p-4">
                    <p className="text-xs text-slate-500">채용 목표</p>
                    <p className="mt-1 text-2xl font-bold">{job.target}명</p>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  {stages.map((stage) => (
                    <div key={stage} className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-sm">
                      <span>{stage}</span>
                      <span className="font-semibold">{job.stageCounts[stage]}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-slate-500">채용담당</span>
                  <span className="font-semibold text-slate-900">{job.hiringManager}</span>
                </div>
              </SectionCard>
            ))}
          </div>
        )}

        {selectedCandidate && (
          <section className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4">
            <div className="max-h-[90vh] w-full max-w-2xl overflow-auto rounded-3xl bg-white p-6 shadow-soft">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-2xl font-bold text-slate-900">{selectedCandidate.name}</p>
                  <p className="mt-1 text-sm text-slate-500">{selectedCandidate.jobTitle}</p>
                </div>
                <button className="rounded-2xl border border-slate-200 px-3 py-2" onClick={() => setSelectedCandidate(null)}>
                  닫기
                </button>
              </div>

              <div className="mt-6 grid gap-3 md:grid-cols-2">
                <div className="rounded-2xl bg-slate-50 p-4"><p className="text-xs text-slate-500">현재 단계</p><p className="mt-1 font-semibold">{selectedCandidate.stage}</p></div>
                <div className="rounded-2xl bg-slate-50 p-4"><p className="text-xs text-slate-500">평가 점수</p><p className="mt-1 font-semibold">{selectedCandidate.score} / 5.0</p></div>
                <div className="rounded-2xl bg-slate-50 p-4"><p className="text-xs text-slate-500">이메일</p><p className="mt-1 font-semibold break-all">{selectedCandidate.email}</p></div>
                <div className="rounded-2xl bg-slate-50 p-4"><p className="text-xs text-slate-500">면접 일정</p><p className="mt-1 font-semibold">{selectedCandidate.interviewDate}</p></div>
              </div>

              <div className="mt-4 rounded-2xl bg-slate-50 p-4">
                <p className="text-xs text-slate-500">핵심 경험</p>
                <p className="mt-1 font-semibold">{selectedCandidate.experience}</p>
              </div>

              <div className="mt-4 rounded-2xl bg-slate-50 p-4">
                <p className="text-xs text-slate-500">메모</p>
                <p className="mt-1 leading-7 text-slate-700">{selectedCandidate.memo}</p>
              </div>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
