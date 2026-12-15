import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { InteractiveWidgetType } from '../types/portfolio';

interface InteractiveWidgetsProps {
  type: InteractiveWidgetType;
}

export function InteractiveWidgets({ type }: InteractiveWidgetsProps) {
  switch (type) {
    case 'sim2real':
      return <Sim2RealWidget />;
    case 'cosmos-studio':
      return <CosmosStudioWidget />;
    case 'carla-openusd':
      return <CarlaOpenUsdWidget />;
    case 'kdic-chatbot':
      return <KdicChatbotWidget />;
    case 'kdic-search':
      return <KdicSearchWidget />;
    case 'kdic-admin':
      return <KdicAdminWidget />;
    case 'control-lab':
      return <ControlLabWidget />;
  }
}

function Sim2RealWidget() {
  const [tab, setTab] = useState<'tl' | 'lane' | 'models' | 'showcase'>('tl');

  const showcaseWorks = [
    {
      name: '① Town12 · 비 오는 도심',
      spec: '121f · Seed 4000 · CFG 3.0',
      controls: '혼합 깊이 0.5 · Seg 0.35 · WSM 0.15 · 재질 0.025(우천)',
    },
    {
      name: '② Town12 · 맑은 낮',
      spec: '121f · Seed 1024 · CFG 4.0',
      controls: 'DepthLanes 0.52 · Seg 0.35 · WSM 0.13 · 재질 0.035(건조)',
    },
    {
      name: '③ Town12 · 석양',
      spec: '121f · Seed 5000 · CFG 3.0',
      controls: '혼합 깊이 0.35 · Seg 0.35 · WSM 0.15 · 재질 0.025(건조)',
    },
    {
      name: '④ Town12 · 야간',
      spec: '121f · Seed 4000 · CFG 5.0',
      controls: '혼합 깊이 0.5 · Seg 0.35 · WSM 0.15 · 재질 0.025(건조)',
    },
    {
      name: '⑤ Town05 053 · 맑은 낮 좌회전',
      spec: '93f · Seed 1024 · CFG 4.0',
      controls: 'DepthLanes 0.556 · 점등색 Seg 0.394 · Vis 0.05 · 재질 0.035(건조)',
    },
  ];

  const tlStages = [
    {
      label: 'G-buffer 직접 재질 투입 (BaseColor 미발광)',
      value: '전방 렌즈 294회 모두 소실',
      pct: 0,
      note: '건물 깜빡임 39.37 → 29.04 개선과 함께 발광 소실 확인',
      muted: true,
    },
    {
      label: 'G-buffer Nano v1 (초기 야간 교차 적색 정위치)',
      value: '345 / 456 (75.66%)',
      pct: 75.66,
      note: '모델 직후 기준',
      muted: true,
    },
    {
      label: 'G-buffer Nano v2 (점등색 Seg · 설정 동시 조정)',
      value: '410 / 456 (89.91%)',
      pct: 89.91,
      note: '모델 직후 기준 (+65건, 다중 설정 동시 변경)',
      muted: false,
    },
    {
      label: '후처리 복원 포함 최종 렌즈 중심색',
      value: '빨강 456/456 · 초록 295/295',
      pct: 100,
      note: '후처리 파이프라인 복원 포함 (모델 직후 성능과 구분)',
      muted: false,
    },
  ];

  const models = [
    { name: 'Cosmos 3 / Nano', strength: '날씨·재질 사실감 우수', limit: '35/35 직후 디코딩 OOM → CPU Latent 복구 필요' },
    { name: 'Cosmos Transfer 2.5 (2B)', strength: '기준 파이프라인 안정 동작', limit: '단일 Edge만 사용 시 밤·우천 질감 한계' },
    { name: 'LTX-2.5 (ComfyUI)', strength: '93프레임 GPU 1장 약 37초로 고속', limit: '후반부 기둥 겹침 및 차선 변형 발생' },
    { name: 'Wan2.1-VACE (1.3B·14B)', strength: '신호등 영역 마스크 분리 실험 가능', limit: '마스크·가중치 정밀 튜닝 필요' },
    { name: 'HyPER-GAN v2', strength: '신호등·차선 구조 유지 양호', limit: '밝은 노면 과노출 경향 확인' },
    { name: 'NeuralSRender v2', strength: '표면 질감 표현 선명', limit: '교차 적색→녹색 반전, 83번 프레임 차량 소실 발견' },
  ];

  return (
    <div className="widget-box">
      <div className="widget-header">
        <span className="widget-title">
          <SlidersHorizontal size={15} />
          인터랙티브 비교: 신호등 · 차선 정량 검수 &amp; 모델 대조
        </span>
        <div className="widget-tabs">
          <button
            type="button"
            className={`widget-tab ${tab === 'tl' ? 'active' : ''}`}
            onClick={() => setTab('tl')}
          >
            신호등 단계별 수치
          </button>
          <button
            type="button"
            className={`widget-tab ${tab === 'lane' ? 'active' : ''}`}
            onClick={() => setTab('lane')}
          >
            야간 차선 윤곽
          </button>
          <button
            type="button"
            className={`widget-tab ${tab === 'models' ? 'active' : ''}`}
            onClick={() => setTab('models')}
          >
            6종 모델 비교표
          </button>
          <button
            type="button"
            className={`widget-tab ${tab === 'showcase' ? 'active' : ''}`}
            onClick={() => setTab('showcase')}
          >
            대표작 5편 제작 설정
          </button>
        </div>
      </div>

      {tab === 'tl' && (
        <div className="bar-compare-list">
          {tlStages.map((item) => (
            <div key={item.label}>
              <div className="bar-row-head">
                <strong>{item.label}</strong>
                <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent)' }}>
                  {item.value}
                </span>
              </div>
              <div className="bar-track">
                <div
                  className={`bar-fill ${item.muted ? 'bar-fill-muted' : ''}`}
                  style={{ width: `${item.pct}%` }}
                />
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-muted)', marginTop: 3 }}>
                {item.note}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'lane' && (
        <div className="bar-compare-list">
          <div>
            <div className="bar-row-head">
              <strong>Edge no-veg 제어 (식생 경계 제외)</strong>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent)' }}>
                92.78%
              </span>
            </div>
            <div className="bar-track">
              <div className="bar-fill bar-fill-muted" style={{ width: '92.78%' }} />
            </div>
          </div>
          <div>
            <div className="bar-row-head">
              <strong>DepthLanes 제어 (차선 중심 깊이)</strong>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent)' }}>
                96.90% (+4.12%p)
              </span>
            </div>
            <div className="bar-track">
              <div className="bar-fill" style={{ width: '96.9%' }} />
            </div>
          </div>
          <p style={{ margin: '4px 0 0', fontSize: 12, color: 'var(--ink-muted)' }}>
            측정 조건: 야간 053 93프레임 · 기준 윤곽 775,610픽셀 · 허용 오차 3픽셀 · 위치만 측정(눈 장면에서 DepthLanes의 흰 정지선→노란색 색 오류는 별도 발견).
          </p>
        </div>
      )}

      {tab === 'models' && (
        <table className="widget-table">
          <thead>
            <tr>
              <th>생성형 모델</th>
              <th>관찰 강점</th>
              <th>발견된 한계</th>
            </tr>
          </thead>
          <tbody>
            {models.map((m) => (
              <tr key={m.name}>
                <td><strong>{m.name}</strong></td>
                <td>{m.strength}</td>
                <td>{m.limit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {tab === 'showcase' && (
        <div>
          <table className="widget-table">
            <thead>
              <tr>
                <th>대표작 (Cosmos3-Nano)</th>
                <th>프레임 · Seed · CFG</th>
                <th>제어신호 · Normal/Roughness</th>
              </tr>
            </thead>
            <tbody>
              {showcaseWorks.map((w) => (
                <tr key={w.name}>
                  <td><strong>{w.name}</strong></td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}>{w.spec}</td>
                  <td>{w.controls}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p style={{ margin: '8px 0 0', fontSize: 11.5, color: 'var(--ink-muted)' }}>
            공통 설정: Cosmos3-Nano · 1280×720 · 16fps · UniPC 24스텝 · 제어 가이던스 1.35 · shift 10 · 첫 프레임 조건 1장 · BaseColor/Depth/Metallic 게이트 0.
          </p>
        </div>
      )}
    </div>
  );
}

function CosmosStudioWidget() {
  const [layer, setLayer] = useState<'ui' | 'queue' | 'oom'>('oom');

  const details = {
    ui: {
      title: '1층 · Web Workbench & 시나리오 스튜디오 연동 UI',
      points: [
        '등록 시점 입력 영상과 58종 제어신호 파라미터 프리셋을 스냅샷으로 고정해 실험 혼선을 차단했습니다.',
        '실행 전 GPU 점유를 확인해 예/아니오로 충돌을 예방합니다.',
        'V3에서는 동료의 시나리오 스튜디오 녹화 갤러리(카메라 선택)와 연동해 원본–변환 결과를 동일 시각으로 비교합니다.',
      ],
    },
    queue: {
      title: '2층 · SQLite 순차 대기열 & Supervisor 분리',
      points: [
        '웹 서버와 큐 워커·실행 감독(supervisor)을 분리해 브라우저 또는 SSH 원격 접속이 끊겨도 작업이 중단되지 않습니다.',
        '모델이 실제로 분할한 구간 수 기준으로 진행률을 계산하며, 일시정지·재개·취소와 전용 로그 페이지를 제공합니다.',
        '로컬 큐에 124건 등록(완료 91 · 실패 17 · 취소 16), 상태 전이·큐 단위/통합 테스트 84개를 통과했습니다.',
      ],
    },
    oom: {
      title: '3층 · Cosmos 3 OOM 구간 계측 & CPU Latent 재디코딩',
      points: [
        'RTX 5090 2장으로도 샘플링 35/35 직후 디코딩 단계에서 VRAM OOM이 반복 발생해 구간(인코딩·샘플링·디코딩)을 나눠 계측했습니다.',
        '샘플링 후 중간 잠재값(latents)을 CPU 메모리에 저장하는 훅(cosmos3_hooks·latents)을 구성했습니다.',
        '디코딩 실패 시 앞단 샘플링을 다시 돌리지 않고 retry_decode로 디코딩부터 재시도해 93프레임 3날씨 완주에 성공했습니다.',
      ],
    },
  };

  const active = details[layer];

  return (
    <div className="widget-box">
      <div className="widget-header">
        <span className="widget-title">
          <SlidersHorizontal size={15} />
          인터랙티브 아키텍처 탐색: 계층별 설계 포인트
        </span>
        <div className="widget-tabs">
          <button
            type="button"
            className={`widget-tab ${layer === 'ui' ? 'active' : ''}`}
            onClick={() => setLayer('ui')}
          >
            Web Workbench · 연동
          </button>
          <button
            type="button"
            className={`widget-tab ${layer === 'queue' ? 'active' : ''}`}
            onClick={() => setLayer('queue')}
          >
            SQLite 큐 · Supervisor
          </button>
          <button
            type="button"
            className={`widget-tab ${layer === 'oom' ? 'active' : ''}`}
            onClick={() => setLayer('oom')}
          >
            CPU Latent · 재디코딩
          </button>
        </div>
      </div>

      <div className="callout-panel" style={{ background: '#ffffff' }}>
        <div className="callout-label">{active.title}</div>
        <ul className="solution-list">
          {active.points.map((pt) => (
            <li key={pt}>{pt}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CarlaOpenUsdWidget() {
  const [tab, setTab] = useState<'batch' | 'signals'>('batch');

  const adjustments = [
    { target: '010 · 059 · 073', item: '저속 주행 명령', action: '목표 속도 미달로 정지 판정되던 시나리오의 명령 속도 하한 보정' },
    { target: '011 · 012 · 015 · 087 · 093', item: '보행자/소품 스폰 좌표', action: '도로 경계 겹침 및 미등장 예외를 스폰 좌표 조정으로 해소' },
    { target: '077', item: '제동 트리거 거리', action: '16 m → 20 m 확장 및 경로 배열 범위·None 예외 수정 (adjustments.json 기록)' },
  ];

  return (
    <div className="widget-box">
      <div className="widget-header">
        <span className="widget-title">
          <SlidersHorizontal size={15} />
          인터랙티브 기록: 101편 배치 보정 &amp; 시그널 대조
        </span>
        <div className="widget-tabs">
          <button
            type="button"
            className={`widget-tab ${tab === 'batch' ? 'active' : ''}`}
            onClick={() => setTab('batch')}
          >
            adjustments.json 보정 사례
          </button>
          <button
            type="button"
            className={`widget-tab ${tab === 'signals' ? 'active' : ''}`}
            onClick={() => setTab('signals')}
          >
            실차 vs CARLA 시그널 분류
          </button>
        </div>
      </div>

      {tab === 'batch' ? (
        <table className="widget-table">
          <thead>
            <tr>
              <th>대상 시나리오</th>
              <th>보정 항목</th>
              <th>조치 및 기록 내용</th>
            </tr>
          </thead>
          <tbody>
            {adjustments.map((row) => (
              <tr key={row.target}>
                <td><strong>{row.target}</strong></td>
                <td>{row.item}</td>
                <td>{row.action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="bar-compare-list">
          <div>
            <div className="bar-row-head">
              <strong>원본 스키마 경로 대조 (CARLA 133개 vs 실차 750개)</strong>
              <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, color: 'var(--accent)' }}>
                대응 후보 26개 도출
              </span>
            </div>
            <p style={{ margin: '0 0 8px', fontSize: 12.5, color: 'var(--ink-secondary)' }}>
              1MB 경량화보다 단위·좌표축·센서 의미 일치를 우선 적용해 18개 추출 후보 중 실무 시험 가능 항목을 분류했습니다.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 10 }}>
            <div className="callout-panel" style={{ background: '#ffffff' }}>
              <div className="callout-label">우선 시험 분류 (14개)</div>
              <p className="callout-text">단위와 물리 의미 대응이 명확해 시그널 로거 매핑 우선 검증 대상으로 분류했습니다.</p>
            </div>
            <div className="callout-panel" style={{ background: '#ffffff' }}>
              <div className="callout-label">정의 · 보정 확인 필요 (4개)</div>
              <p className="callout-text">예: 시뮬레이터 조향 입력값을 실측 핸들 각도로 직접 옮길 수 없어 별도 보정식을 확인 대상으로 남겼습니다.</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function KdicChatbotWidget() {
  const [tab, setTab] = useState<'intent' | 'answer' | 'domains'>('intent');

  const domains = [
    '예금자보호제도',
    '예금보험금',
    '고객 미수령금',
    '착오송금',
    '채무조정',
    '은닉재산',
  ];

  const intents = ['정보 안내', '신청 · 처리', '현황 안내'];

  const modes = [
    { name: '쉬운 설명 모드', desc: '일반 민원인이 금융·법률 용어 없이 절차를 이해할 수 있도록 풀어서 안내' },
    { name: '전문가 설명 모드', desc: '근거 조항·조건·예외 사항을 실무 기준에 맞춰 구체적으로 정리' },
  ];

  return (
    <div className="widget-box">
      <div className="widget-header">
        <span className="widget-title">
          <SlidersHorizontal size={15} />
          인터랙티브 아키텍처: 질의 이해 · 답변 전략 · 6개 업무 UI
        </span>
        <div className="widget-tabs">
          <button
            type="button"
            className={`widget-tab ${tab === 'intent' ? 'active' : ''}`}
            onClick={() => setTab('intent')}
          >
            질의 이해 (V1.5 선정)
          </button>
          <button
            type="button"
            className={`widget-tab ${tab === 'answer' ? 'active' : ''}`}
            onClick={() => setTab('answer')}
          >
            답변 전략 (C안 · D안)
          </button>
          <button
            type="button"
            className={`widget-tab ${tab === 'domains' ? 'active' : ''}`}
            onClick={() => setTab('domains')}
          >
            6개 업무 &amp; UI 옵션
          </button>
        </div>
      </div>

      {tab === 'intent' && (
        <div className="callout-panel" style={{ background: '#ffffff' }}>
          <div className="callout-label">후보 V3.1 · V2.2 · V1.5 비교 → 최종 V1.5 선정 (팀 공동)</div>
          <ul className="solution-list">
            <li><strong>안전한 검색 이관</strong>: 모호한 질문은 무리하게 단정하지 않고 업무·의도 조건을 유지해 검색 단계로 넘기도록 설계했습니다.</li>
            <li><strong>LLM 호출량 절감</strong>: 과도한 다단계 분류 호출(V3.1·V2.2 계열 대비)을 줄여 실제 서비스 응답 지연시간 균형을 맞췄습니다.</li>
            <li><strong>단계별 진행 표시 UI</strong>: 질문 해석 → 공식 안내 검색 → 신청 조건/예외 확인 → 답변 정리 진행률(72% 등)을 실시간 표시합니다.</li>
          </ul>
        </div>
      )}

      {tab === 'answer' && (
        <div className="two-col-detail" style={{ marginBottom: 0 }}>
          <div className="callout-panel" style={{ background: '#ffffff' }}>
            <div className="callout-label">기본 전략 · C안 (Evidence Pack + Fact Index)</div>
            <p className="callout-text">
              단일 업무 질문에 대해 검색된 공식 문단에서 직접 답변 판단과 연결된 핵심 근거만 추려 “왜 이렇게 답변했나요?” 카드와 공식 출처 5건을 함께 제시합니다.
            </p>
          </div>
          <div className="callout-panel" style={{ background: '#ffffff' }}>
            <div className="callout-label">교차 비교 · D안 (Answer Skeleton 선구성)</div>
            <p className="callout-text">
              두 개 이상의 업무나 조건을 비교해야 하는 질문에서는 답변 뼈대(Answer Skeleton)를 먼저 잡은 뒤 누락 없이 항목별 근거를 채워 응답합니다.
            </p>
          </div>
        </div>
      )}

      {tab === 'domains' && (
        <div className="bar-compare-list">
          <div>
            <div className="callout-label" style={{ marginBottom: 6 }}>지원 대상 6개 핵심 업무</div>
            <div className="pill-list">
              {domains.map((d) => (
                <span key={d} className="skill-pill" style={{ background: '#ffffff' }}>
                  {d}
                </span>
              ))}
            </div>
          </div>
          <div>
            <div className="callout-label" style={{ marginBottom: 6 }}>질의 의도 분류 (3종) &amp; 후속 질문</div>
            <div className="pill-list">
              {intents.map((i) => (
                <span key={i} className="skill-pill" style={{ background: '#ffffff' }}>
                  {i}
                </span>
              ))}
              <span className="skill-pill" style={{ background: '#ffffff' }}>
                공식 근거·출처 5건 펼치기
              </span>
              <span className="skill-pill" style={{ background: '#ffffff' }}>
                이어서 많이 묻는 후속 질문 태그
              </span>
            </div>
          </div>
          <div className="two-col-detail" style={{ marginBottom: 0 }}>
            {modes.map((m) => (
              <div key={m.name} className="callout-panel" style={{ background: '#ffffff' }}>
                <div className="callout-label">{m.name}</div>
                <p className="callout-text">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function KdicSearchWidget() {
  const [view, setView] = useState<'chart' | 'methods'>('chart');

  const metrics = [
    { name: 'Hit@3 (상위 3개 내 정답 포함)', base: 65.0, rerank: 80.83, delta: '+15.83%p' },
    { name: 'Recall@5 (상위 5개 정답 재현율)', base: 67.19, rerank: 80.42, delta: '+13.22%p' },
    { name: 'nDCG@5 (순위 가중 정렬 품질)', base: 55.37, rerank: 68.0, delta: '+12.63%p' },
  ];

  const methods = [
    'BM25 (기본 키워드 검색)',
    'Nori (한국어 형태소 분석)',
    'Dense (BGE-M3 임베딩)',
    'Structured Dense (구조화 청크)',
    'Sparse (어휘 가중치)',
    'Hybrid A (BGE-M3 0.85 + Nori 0.15, RRF c=10)',
    'Hybrid A + Reranker (최종 선정 조합)',
    'Parent–Child 계층 검색',
  ];

  return (
    <div className="widget-box">
      <div className="widget-header">
        <span className="widget-title">
          <SlidersHorizontal size={15} />
          인터랙티브 지표: Hybrid A vs +Reranker (120문항 동일 조건)
        </span>
        <div className="widget-tabs">
          <button
            type="button"
            className={`widget-tab ${view === 'chart' ? 'active' : ''}`}
            onClick={() => setView('chart')}
          >
            핵심 지표 상승폭
          </button>
          <button
            type="button"
            className={`widget-tab ${view === 'methods' ? 'active' : ''}`}
            onClick={() => setView('methods')}
          >
            대조한 8종 검색 방식
          </button>
        </div>
      </div>

      {view === 'chart' ? (
        <div className="bar-compare-list">
          {metrics.map((m) => (
            <div key={m.name}>
              <div className="bar-row-head">
                <strong>{m.name}</strong>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12.5 }}>
                  {m.base.toFixed(2)}% →{' '}
                  <strong style={{ color: 'var(--accent)' }}>
                    {m.rerank.toFixed(2)}% ({m.delta})
                  </strong>
                </span>
              </div>
              <div style={{ display: 'grid', gap: 4 }}>
                <div className="bar-track" title="Hybrid A 기준">
                  <div className="bar-fill bar-fill-muted" style={{ width: `${m.base}%` }} />
                </div>
                <div className="bar-track" title="Hybrid A + Reranker">
                  <div className="bar-fill" style={{ width: `${m.rerank}%` }} />
                </div>
              </div>
            </div>
          ))}
          <p style={{ margin: '4px 0 0', fontSize: 11.5, color: 'var(--ink-muted)' }}>
            회색 막대: Hybrid A (BGE-M3 0.85 + BM25-Nori 0.15, Weighted RRF c=10) / 녹색 막대: +Reranker 적용 (동일 질문·Gold·K 저장 로그 비교).
          </p>
        </div>
      ) : (
        <div className="pill-list">
          {methods.map((method) => (
            <span key={method} className="skill-pill" style={{ background: '#ffffff' }}>
              {method}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function KdicAdminWidget() {
  const [stage, setStage] = useState<0 | 1 | 2 | 3>(2);

  const stages = [
    {
      name: '1. 편집 (Draft)',
      rule: '운영 중 소스 코드 직접 수정 금지 · 허용된 파라미터만 편집',
      detail: '프롬프트, 검색 가중치, 청크 수정안을 초안 상태로 작성하며 챗봇 서비스 본체에는 영향을 주지 않습니다.',
    },
    {
      name: '2. 보관 (Preset Archive)',
      rule: '수정 설정에 이름 지정 저장 · 이전 조합 즉시 불러오기',
      detail: '여러 화면에 입력값이 흩어져 유실되던 문제를 해소하기 위해 실험 설정에 이름을 부여해 보관·복원합니다.',
    },
    {
      name: '3. 검증 (Validate & Guard)',
      rule: '완료 표시만으로 반영 금지 · 파싱 원문 확인 & 빈 청크 차단',
      detail: '검색 평가기·챗봇 테스트로 검증하고, 수집/청킹 단계에서 텍스트가 비어 있는 청크의 운영 반영을 차단합니다.',
    },
    {
      name: '4. 반영센터 & 운영 관찰',
      rule: '미리보기 → 승인 → 롤백 이력 · 캐시 적중 비용 분리 로그',
      detail: '승인 후 반영하며 이상 시 이전 버전으로 롤백합니다. 캐시 응답 시 최초 생성 토큰과 이번 요청 실제 사용 토큰·응답시간을 분리 기록합니다.',
    },
  ];

  const current = stages[stage];

  return (
    <div className="widget-box">
      <div className="widget-header">
        <span className="widget-title">
          <SlidersHorizontal size={15} />
          인터랙티브 워크플로우: 4단계 운영 반영 원칙
        </span>
        <div className="widget-tabs">
          {stages.map((s, idx) => (
            <button
              key={s.name}
              type="button"
              className={`widget-tab ${stage === idx ? 'active' : ''}`}
              onClick={() => setStage(idx as 0 | 1 | 2 | 3)}
            >
              {s.name}
            </button>
          ))}
        </div>
      </div>

      <div className="callout-panel" style={{ background: '#ffffff' }}>
        <div className="callout-label">{current.rule}</div>
        <p className="callout-text">{current.detail}</p>
      </div>
    </div>
  );
}

function ControlLabWidget() {
  const [study, setStudy] = useState<'nnf' | 'rls' | 'apollo'>('nnf');

  return (
    <div className="widget-box">
      <div className="widget-header">
        <span className="widget-title">
          <SlidersHorizontal size={15} />
          인터랙티브 비교: 모델 · 폐루프 제어 특성 대조
        </span>
        <div className="widget-tabs">
          <button
            type="button"
            className={`widget-tab ${study === 'nnf' ? 'active' : ''}`}
            onClick={() => setStudy('nnf')}
          >
            졸업논문 · ICROS (NNF)
          </button>
          <button
            type="button"
            className={`widget-tab ${study === 'rls' ? 'active' : ''}`}
            onClick={() => setStudy('rls')}
          >
            KSAE 2025 (RLS 적응제어)
          </button>
          <button
            type="button"
            className={`widget-tab ${study === 'apollo' ? 'active' : ''}`}
            onClick={() => setStudy('apollo')}
          >
            Team Apollo (HIL · 프레임)
          </button>
        </div>
      </div>

      {study === 'nnf' && (
        <table className="widget-table">
          <thead>
            <tr>
              <th>비교 모델 (BMW 5 · 40km/h S-커브)</th>
              <th>입력 변수 &amp; 수렴</th>
              <th>CarMaker 폐루프 실주행 결과</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Case 1 (최소 입력)</strong></td>
              <td>종방향 속도(Vx) + 목표 경로 · 약 36 Epoch</td>
              <td>조향각이 부드럽고 전 구간 진동이 거의 발생하지 않음</td>
            </tr>
            <tr>
              <td><strong>Case 2 (확장 입력)</strong></td>
              <td>Case 1 + 요 각속도(yaw rate) + 횡가속도(ay) · 약 20 Epoch (검증 MSE 약 2자릿수 이상 낮음)</td>
              <td>학습 오차는 매우 낮았으나 곡선·전이 구간에서 조향 진동 발생 → <strong>낮은 MSE ≠ 안정 제어</strong> 입증</td>
            </tr>
          </tbody>
        </table>
      )}

      {study === 'rls' && (
        <div className="two-col-detail" style={{ marginBottom: 0 }}>
          <div className="callout-panel" style={{ background: '#ffffff' }}>
            <div className="callout-label">Case-1 조향 도출 구조</div>
            <p className="callout-text">
              횡방향 오차 방정식에서 후륜 조향을, 요각 오차 방정식에서 전륜 조향을 도출(RLS 추정 + Lyapunov 직접법). S-커브에서 상대적 <strong>동위상</strong> 조향 특성을 보였습니다.
            </p>
          </div>
          <div className="callout-panel" style={{ background: '#ffffff' }}>
            <div className="callout-label">Case-2 조향 도출 구조</div>
            <p className="callout-text">
              Case-1과 반대 오차 방정식에서 전·후륜 입력을 도출. 두 Case 모두 합리적 추종 성능을 보였으며, Case-2는 상대적 <strong>역위상</strong> 조향 특성을 나타냈습니다.
            </p>
          </div>
        </div>
      )}

      {study === 'apollo' && (
        <div className="callout-panel" style={{ background: '#ffffff' }}>
          <div className="callout-label">Team Apollo (2024.03 ~ 2025.11 · 부원)</div>
          <p className="callout-text">
            신경망 기반 제어를 HIL(Hardware-in-the-Loop) 종방향 제어 실험에 활용하는 아이디어를 제안하고 차량 프레임 가공에 참여했습니다. 기업 연계 과제 세부 자료는 보안 원칙에 따라 제외했습니다.
          </p>
        </div>
      )}
    </div>
  );
}
