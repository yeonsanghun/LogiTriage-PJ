"use client";

import { useState } from "react";

type Priority = "critical" | "high" | "medium" | "low";
type Status = "pending" | "in-progress" | "resolved" | "closed";
type Category = "delayed" | "damaged" | "missing" | "wrong-address" | "other";

interface Issue {
  id: string;
  orderNumber: string;
  category: Category;
  priority: Priority;
  status: Status;
  description: string;
  createdAt: string;
  assignedTo?: string;
}

const categoryLabels: Record<Category, string> = {
  delayed: "배송 지연",
  damaged: "상품 손상",
  missing: "상품 누락",
  "wrong-address": "주소 오류",
  other: "기타",
};

const priorityLabels: Record<Priority, string> = {
  critical: "긴급",
  high: "높음",
  medium: "보통",
  low: "낮음",
};

const priorityColors: Record<Priority, string> = {
  critical: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
  high: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400",
  medium: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  low: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
};

const statusLabels: Record<Status, string> = {
  pending: "대기중",
  "in-progress": "진행중",
  resolved: "해결됨",
  closed: "종료",
};

// 샘플 데이터
const sampleIssues: Issue[] = [
  {
    id: "1",
    orderNumber: "ORD-2024-001",
    category: "delayed",
    priority: "critical",
    status: "in-progress",
    description: "배송 예정일 지연 - 고객 불만 접수",
    createdAt: "2024-02-19 09:30",
    assignedTo: "김대응",
  },
  {
    id: "2",
    orderNumber: "ORD-2024-002",
    category: "damaged",
    priority: "high",
    status: "pending",
    description: "포장 파손으로 인한 상품 손상",
    createdAt: "2024-02-19 10:15",
  },
  {
    id: "3",
    orderNumber: "ORD-2024-003",
    category: "wrong-address",
    priority: "medium",
    status: "in-progress",
    description: "배송 주소 오류 - 재배송 필요",
    createdAt: "2024-02-19 11:00",
    assignedTo: "이처리",
  },
  {
    id: "4",
    orderNumber: "ORD-2024-004",
    category: "missing",
    priority: "high",
    status: "pending",
    description: "일부 상품 누락 확인",
    createdAt: "2024-02-19 11:45",
  },
  {
    id: "5",
    orderNumber: "ORD-2024-005",
    category: "delayed",
    priority: "low",
    status: "resolved",
    description: "배송 지연 - 고객 동의 완료",
    createdAt: "2024-02-18 14:20",
    assignedTo: "박해결",
  },
];

export default function Home() {
  const [selectedPriority, setSelectedPriority] = useState<Priority | "all">("all");
  const [selectedStatus, setSelectedStatus] = useState<Status | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredIssues = sampleIssues.filter((issue) => {
    const matchesPriority = selectedPriority === "all" || issue.priority === selectedPriority;
    const matchesStatus = selectedStatus === "all" || issue.status === selectedStatus;
    const matchesSearch =
      searchQuery === "" ||
      issue.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      issue.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesPriority && matchesStatus && matchesSearch;
  });

  const stats = {
    total: sampleIssues.length,
    critical: sampleIssues.filter((i) => i.priority === "critical").length,
    inProgress: sampleIssues.filter((i) => i.status === "in-progress").length,
    pending: sampleIssues.filter((i) => i.status === "pending").length,
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black">
      {/* Header */}
      <header className="border-b border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-black dark:text-zinc-50">
                LogiTriage
              </h1>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                물류/배송 이슈 분류 및 우선순위 관리 시스템
              </p>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="/login"
                className="text-sm text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-zinc-50"
              >
                로그인
              </a>
              <button className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-black dark:hover:bg-zinc-200">
                새 이슈 등록
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* 통계 카드 */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
            <div className="text-sm text-zinc-600 dark:text-zinc-400">전체 이슈</div>
            <div className="mt-2 text-3xl font-bold text-black dark:text-zinc-50">
              {stats.total}
            </div>
          </div>
          <div className="rounded-lg border border-red-200 bg-red-50 p-6 dark:border-red-900 dark:bg-red-900/20">
            <div className="text-sm text-red-600 dark:text-red-400">긴급 이슈</div>
            <div className="mt-2 text-3xl font-bold text-red-700 dark:text-red-400">
              {stats.critical}
            </div>
          </div>
          <div className="rounded-lg border border-blue-200 bg-blue-50 p-6 dark:border-blue-900 dark:bg-blue-900/20">
            <div className="text-sm text-blue-600 dark:text-blue-400">진행중</div>
            <div className="mt-2 text-3xl font-bold text-blue-700 dark:text-blue-400">
              {stats.inProgress}
            </div>
          </div>
          <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-6 dark:border-yellow-900 dark:bg-yellow-900/20">
            <div className="text-sm text-yellow-600 dark:text-yellow-400">대기중</div>
            <div className="mt-2 text-3xl font-bold text-yellow-700 dark:text-yellow-400">
              {stats.pending}
            </div>
          </div>
        </div>

        {/* 필터 및 검색 */}
        <div className="mb-6 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              <input
                type="text"
                placeholder="주문번호 또는 설명 검색..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm focus:border-black focus:outline-none focus:ring-2 focus:ring-black/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50 dark:focus:border-zinc-500 min-w-[200px]"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <select
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value as Priority | "all")}
                className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm focus:border-black focus:outline-none focus:ring-2 focus:ring-black/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50 dark:focus:border-zinc-500"
              >
                <option value="all">모든 우선순위</option>
                <option value="critical">긴급</option>
                <option value="high">높음</option>
                <option value="medium">보통</option>
                <option value="low">낮음</option>
              </select>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value as Status | "all")}
                className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm focus:border-black focus:outline-none focus:ring-2 focus:ring-black/20 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-50 dark:focus:border-zinc-500"
              >
                <option value="all">모든 상태</option>
                <option value="pending">대기중</option>
                <option value="in-progress">진행중</option>
                <option value="resolved">해결됨</option>
                <option value="closed">종료</option>
              </select>
            </div>
          </div>
        </div>

        {/* 이슈 목록 */}
        <div className="rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900">
          <div className="border-b border-zinc-200 px-6 py-4 dark:border-zinc-800">
            <h2 className="text-lg font-semibold text-black dark:text-zinc-50">
              이슈 목록 ({filteredIssues.length})
            </h2>
          </div>
          <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
            {filteredIssues.length === 0 ? (
              <div className="px-6 py-12 text-center text-zinc-500 dark:text-zinc-400">
                표시할 이슈가 없습니다.
              </div>
            ) : (
              filteredIssues.map((issue) => (
                <div
                  key={issue.id}
                  className="px-6 py-4 transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/50"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-black dark:text-zinc-50">
                          {issue.orderNumber}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${priorityColors[issue.priority]}`}
                        >
                          {priorityLabels[issue.priority]}
                        </span>
                        <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                          {categoryLabels[issue.category]}
                        </span>
                        <span className="text-xs text-zinc-500 dark:text-zinc-400">
                          {statusLabels[issue.status]}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                        {issue.description}
                      </p>
                      <div className="mt-2 flex items-center gap-4 text-xs text-zinc-500 dark:text-zinc-400">
                        <span>생성일: {issue.createdAt}</span>
                        {issue.assignedTo && (
                          <span>담당자: {issue.assignedTo}</span>
                        )}
                      </div>
                    </div>
                    <div className="ml-4 flex gap-2">
                      <button className="rounded-lg border border-zinc-300 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700">
                        상세보기
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
