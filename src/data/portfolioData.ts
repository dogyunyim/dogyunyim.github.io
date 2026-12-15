import {
  ProfileThesisItem,
  Project,
  SkillGroup,
  TimelineItem,
} from '../types/portfolio';

export const PROFILE = {
  nameKo: '임도균',
  nameEn: 'Yim Do Gyun',
  birth: '2000.05.20',
  email: 'dg0520@naver.com',
  githubUrl: 'https://github.com/dogyunyim',
  tilUrl: 'https://github.com/dogyunyim/AI-NLP-TIL',
  headline: '실험을 다시 돌릴 수 있게 만드는 도구를 직접 만들고, 결과를 수치로 검증하는 엔지니어',
  subheadline:
    '차량 제어 연구(학부)에서 시작해 RAG 검색·운영 검증 도구(부트캠프), 자율주행 시뮬레이션·생성형 합성데이터 검증(인턴)까지 설정을 기록·복원하고 원본과 결과를 대조하는 재현 가능한 파이프라인을 구축해 왔습니다.',
  education: '한경국립대학교 기계공학과 학사 졸업 (2019.03 ~ 2026.02)',
  military: '육군 병장 만기전역 (2021.06 ~ 2022.12)',
  photo: './assets/images/id_photo.jpg',
  resumePdf: './docs/resume_yim_dogyun.pdf',
  portfolioPdf: './docs/portfolio_yim_dogyun.pdf',
};

export const THESIS_ITEMS: ProfileThesisItem[] = [
  {
    domain: '차량 제어 · 학부 연구',
    period: '2025 졸업논문',
    lesson: '학습 오차(MSE)가 낮아도 실제 주행은 떨렸다',
    summary:
      '검증 MSE가 약 두 자릿수 낮았던 확장 입력 모델이 CarMaker 폐루프 곡선·전이 구간에서 조향 진동을 일으켜, 오차 지표와 실제 동작을 함께 검증하는 기준을 세웠습니다.',
  },
  {
    domain: 'RAG 챗봇 · AI 부트캠프',
    period: '2026.06 ~ 09',
    lesson: 'Gold ID가 있어도 질문에 맞는 근거는 아니었다',
    summary:
      '128문항·427청크 정답 데이터를 원문과 직접 대조하는 HTML 검수 도구와 운영 반영 전 빈 청크 차단 규칙을 만들어 형식 검사만으로 품질을 단정하지 않도록 했습니다.',
  },
  {
    domain: 'Sim2Real · AI팀 인턴',
    period: '2026.10 ~ 12',
    lesson: '보기 좋은 영상이어도 신호등 색이 바뀌면 오류다',
    summary:
      'G-buffer 직접 입력 시 건물 깜빡임은 줄었으나 전방 신호등 렌즈 294회 관측이 소실된 원인을 규명하고, 점등색 제어와 렌즈별 정량 검수 기준을 도입했습니다.',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'sim2real-validation',
    order: 1,
    category: 'sim2real',
    categoryLabel: '자율주행 · Sim2Real',
    badgeText: '핵심 프로젝트 · Sim2Real 검증',
    title: '자율주행 Sim2Real 실사 변환 & 신호등·차선 정량 검증',
    subtitle:
      'CARLA 시뮬레이션 영상을 생성형 모델로 실사 변환할 때 차선·신호등 점등색 등 주행 핵심 의미가 보존되는지 수치로 검증했습니다.',
    period: '2026.11 (8주 인턴 5~7주차)',
    organization: '주식회사 파트리지시스템즈 AI팀 (미래내일 일경험 6기)',
    roleSummary: 'G-buffer 추출 실험 · 6종 생성형 모델 비교 · 신호등/차선 정량 검증 스크립트 · 대표작 제작',
    thumbnail: './assets/images/sim2real_showcase_rain_cover.jpg',
    thumbnailAlt: 'Town12 비 오는 도심 Cosmos3-Nano 실사 변환 대표작',
    miniPipeline: ['CARLA·G-buffer', '제어신호(Seg·DepthLanes)', '6종 모델 변환', '렌즈·윤곽 검수'],
    cardMetrics: [
      { label: '야간 차선 윤곽 일치', value: '96.90%' },
      { label: '야간 적색 일치', value: '345 → 410/456' },
      { label: '건물 깜빡임', value: '39.37 → 29.04' },
    ],
    problem:
      '생성형 AI로 CARLA 시뮬레이션 영상을 맑음·비·석양·야간 등 실사 스타일로 바꾸면 화질은 좋아지지만, 교차 방향 신호등 색이 적색에서 녹색으로 바뀌거나, 렌즈가 소실되거나, 흰 정지선이 노란색으로 변하는 등 학습 데이터로서 치명적인 의미 오류가 발생했습니다.',
    solution: [
      'CARLA 0.9.16 전환 후 RGB·Depth·Normal·BaseColor·Metallic·Roughness 등 G-buffer 패스를 직접 추출해 추정 패스와 비교하고, BaseColor 패스에 신호등 발광 정보가 포함되지 않아 전방 렌즈 294회 관측이 모두 소실되는 원인을 규명했습니다.',
      'Edge·Canny·DepthLanes·점등색 Segmentation·Vis 마스크와 Town12 카메라 투영 3D 박스(WSM) 제어신호 사전을 구축하고, Cosmos Transfer 2.5·Cosmos 3/Nano·LTX-2.5·Wan2.1-VACE·NeuralRemaster v2·HyPER-GAN v2·NeuralSRender v2를 동일 시점(053 좌회전 등)에서 대조했습니다.',
      '야간 차선 윤곽 픽셀 일치율(허용 3px)과 신호등 렌즈 중심색 검수기(check_lights.py, evaluate_053_0916_ab.py)를 도입하고, 후처리 복원을 포함한 수치와 모델 직후 성능을 엄격히 분리해 보고했습니다.',
    ],
    metrics: [
      {
        label: '야간 차선 윤곽 일치율',
        value: '92.78% → 96.90%',
        note: 'Edge no-veg 92.78% / DepthLanes 96.90% (93프레임·기준 775,610px·허용 3px·위치만 측정)',
      },
      {
        label: '야간 교차 방향 적색 일치',
        value: '345 → 410 / 456',
        note: 'G-buffer Nano v2(6개 날씨). 점등색 Seg 등 다중 설정 동시 변경 포함',
      },
      {
        label: '후처리 포함 렌즈 중심색',
        value: '적 456/456 · 녹 295/295',
        note: '후처리 복원 포함 수치 (모델 직후 성능 410/456과 구분 기록)',
      },
      {
        label: '건물 깜빡임 지표',
        value: '39.37 → 29.04',
        note: '직접 재질 투입 1클립 기준(움직임 보정 전). 단 전방 렌즈 294회 소실 동반',
      },
      {
        label: '변환 연산 비용 실측',
        value: '35~58분 / 28.3GiB',
        note: 'RTX 5090×2, 720p·16fps·24단계 (15초 35분, 19초 46분, 24초 58분)',
      },
      {
        label: '산출물 색인 규모',
        value: '873개 항목',
        note: '11/30 기준 변환본 204 · 제어신호 300 · G-buffer 73 등',
      },
    ],
    pipeline: [
      {
        step: '01',
        title: 'CARLA 원본 · G-buffer 추출',
        detail: 'CARLA 0.9.16/1.0 Town05·Town12 주행 원본과 BaseColor·Depth·Normal·Roughness 패스를 동기화 추출',
      },
      {
        step: '02',
        title: '제어신호 조합 설계',
        detail: '차선 보존용 DepthLanes, 실제 발광색을 담은 점등색 Seg, 동적 객체용 WSM 3D 박스를 장면별로 구성',
      },
      {
        step: '03',
        title: '생성형 실사 변환 · 비교',
        detail: 'Cosmos 3 / Nano 및 6종 비교 모델을 동일 프레임·시드·스텝 조건으로 실행해 질감과 구조 왜곡 대조',
      },
      {
        step: '04',
        title: '렌즈색 · 차선 정량 검수',
        detail: '렌즈별 중심색(적/녹) 일치 건수와 야간 차선 윤곽 3px 이내 일치율을 자동 스크립트로 계측',
      },
      {
        step: '05',
        title: '후처리 · 분리 보고',
        detail: '모델 직후 성능과 후처리 복원(456/456) 수치를 분리 기록하고 Town12 4날씨 대표작 설정 문서화',
      },
    ],
    glossary: [
      {
        term: 'Town05 / Town12 / Town15',
        description:
          'CARLA 시뮬레이터 내 가상 도시 맵 이름입니다. Town05는 교차로 좌회전(053 장면), Town12는 도심 정체·우회전, Town15는 캠퍼스 환경에 사용했습니다.',
      },
      {
        term: 'G-buffer',
        description:
          '렌더링 파이프라인 중간에 추출하는 기하·재질 채널(BaseColor, Depth, Normal, Metallic, Roughness)입니다.',
      },
      {
        term: 'DepthLanes / 점등색 Seg',
        description:
          'DepthLanes는 차선 형태를 강조한 깊이 제어 영상이며, 점등색 Seg는 클래스 ID 대신 실제 빨강/초록 점등색 정보를 보존하도록 만든 분할 영상입니다.',
      },
      {
        term: 'WSM 3D 박스 투영',
        description:
          '카메라 시점으로 차량·보행자·자전거의 3차원 바운딩 박스를 투영해 도심 정체 장면의 객체 형태를 안내하는 제어 입력입니다.',
      },
    ],
    interactiveType: 'sim2real',
    videos: [
      {
        src: './assets/videos/sim2real_showcase_reel.mp4',
        title: '대표작 5편 종합 릴 (Town12 4날씨 · Town05 053 좌회전, 36.06초)',
        caption: 'Cosmos3-Nano(1280×720, 16fps, UniPC 24스텝) 기준으로 제작한 비→맑은 낮→석양→야간→053 좌회전 모음입니다.',
      },
      {
        src: './assets/videos/sim2real_town12_rain.mp4',
        title: '대표작 ① Town12 · 비 오는 도심 (1280×720 · 16fps · 121프레임)',
        caption: '1.81초 앞차 브레이크 해제 시 아스팔트 붉은빛 감소, 4.00초 재점등 시 반사 복원을 확인했습니다(우천용 재질 강도 0.025).',
      },
      {
        src: './assets/videos/sim2real_town12_sunny.mp4',
        title: '대표작 ② Town12 · 맑은 낮 (1280×720 · 16fps · 121프레임)',
        caption: 'DepthLanes 0.52 · Seg 0.35 · WSM 0.13 및 건조 재질 0.035로 석재 벽·창틀·차체 반사의 프레임 간 안정성을 유지했습니다.',
      },
      {
        src: './assets/videos/sim2real_town12_sunset.mp4',
        title: '대표작 ③ Town12 · 석양 (1280×720 · 16fps · 121프레임)',
        caption: '도로 하단은 그늘에 남기고 상층 창과 앞차 뒷유리에만 노을빛이 걸리도록 혼합 깊이 0.35 · Seed 5000으로 구성했습니다.',
      },
      {
        src: './assets/videos/sim2real_town12_night.mp4',
        title: '대표작 ④ Town12 · 야간 (1280×720 · 16fps · 121프레임)',
        caption: '좌측 청록색 CAFE·우측 붉은 BAR 간판과 실내등이 보도·유리에 색별로 번집니다(직선 전조등 노면은 다소 균일함).',
      },
      {
        src: './assets/videos/sim2real_town05_053_sunny.mp4',
        title: '대표작 ⑤ Town05 053 · 맑은 낮 좌회전 (1280×720 · 16fps · 93프레임)',
        caption: 'DepthLanes 0.556 · 점등색 Seg 0.394 · Vis 0.05로 아스팔트 균열·보닛 하늘 반사를 살렸습니다(회전 후 원거리 창 일부 뭉개짐).',
      },
    ],
    images: [
      {
        src: './assets/images/sim2real_showcase_rain_cover.jpg',
        title: '대표작 ① Town12 비 오는 도심 스틸컷 (브레이크등 노면 반사)',
        caption: '혼합 깊이·Seg·WSM 3D 박스 투영과 Normal/Roughness 우천 재질 어댑터를 결합한 대표 변환 화면입니다.',
      },
      {
        src: './assets/images/sim2real_showcase_053_cover.jpg',
        title: '대표작 ⑤ Town05 053 맑은 낮 좌회전 스틸컷',
        caption: '점등색 Seg와 DepthLanes를 적용해 녹색 신호 좌회전 교차로의 차선·신호등과 실사 질감을 함께 유지했습니다.',
      },
      {
        src: './assets/images/intern_nano_rainy_detail.jpg',
        title: 'G-buffer Nano v2 빗길 변환 확대 비교',
        caption: '노면 반사·차선·전방 신호등의 원본 대비 실사 질감 보존 상태를 확대 점검했습니다.',
      },
      {
        src: './assets/images/intern_tl_loss_failure.png',
        title: '원인 규명: 재질 직접 투입 시 신호등 소실(294회) 확인',
        caption: '건물 깜빡임은 39.37→29.04로 줄었지만 BaseColor에 발광 정보가 빠져 전방 렌즈가 소실된 사례입니다.',
      },
      {
        src: './assets/images/intern_tl_lenses_verified.png',
        title: '렌즈별 중심색 자동 검수 결과',
        caption: '교차·전방 신호등 렌즈 좌표를 추적해 빨강·초록 보존 여부를 프레임 단위로 판별했습니다.',
      },
      {
        src: './assets/images/intern_cosmos_model_compare.jpg',
        title: 'Cosmos Transfer 2.5 vs Cosmos 3 동일 시점(3.50초) 비교',
        caption: '맑음·석양·비 조건에서 프롬프트·가이던스·모델 세대 간 차이를 대조했습니다.',
      },
      {
        src: './assets/images/intern_cosmos_vs_neuralsrender.png',
        title: 'Cosmos v3.1 vs NeuralSRender v2 비교 및 차량 소실 점검',
        caption: '질감은 선명했으나 83번 프레임 차량 소실과 교차 방향 신호색 반전을 찾아냈습니다.',
      },
      {
        src: './assets/images/intern_control_guide.jpg',
        title: 'CARLA 053 제어신호 사전 (16종 영상·2종 비교 이미지)',
        caption: 'Edge, Edge no-veg, DepthLanes, Seg, Normal, Roughness 등 신호 특성을 정리했습니다.',
      },
    ],
    techStack: [
      'CARLA 0.9.16 / 1.0',
      'NVIDIA Cosmos 2.5 / 3 / Nano',
      'LTX-2.5 · Wan2.1-VACE',
      'G-buffer · DepthLanes · WSM',
      'Python · PyTorch · FFmpeg',
    ],
    roleBoundary:
      'CARLA 시나리오 생성·녹화·검증 엔진은 동료가 구축했으며, 본인은 053/Town12/Town15 실사 변환 실험, 6종 모델 비교, G-buffer·제어신호 설계 및 신호등/차선 정량 검증 스크립트 작성을 담당했습니다.',
    caveat:
      'v2 야간 적색 개선(345→410/456)은 점등색 Seg 등 여러 설정을 동시에 변경한 결과이므로 단일 원인 효과로 단정하지 않습니다. 후처리 포함 456/456 수치는 모델 직후 성능과 구분해 기록했습니다.',
  },
  {
    id: 'cosmos-studio',
    order: 2,
    category: 'sim2real',
    categoryLabel: '자율주행 · Sim2Real',
    badgeText: '도구 개발 · GPU 큐 · OOM 복구',
    title: 'Cosmos Studio: 생성형 영상 변환 워크벤치 & OOM 복구',
    subtitle:
      'CLI 실행 중 설정 유실과 SSH 끊김·VRAM OOM 문제를 해결하기 위해 대기열 기반 웹 워크벤치와 디코딩 재시도 구조를 설계·개발했습니다.',
    period: '2026.11 ~ 12 (8주 인턴 4~8주차)',
    organization: '주식회사 파트리지시스템즈 AI팀',
    roleSummary: 'Cosmos Studio V1~V3 웹 워크벤치 · SQLite 순차 큐 · OOM Latent 오프로드 · 스튜디오 연동 UI',
    thumbnail: './assets/images/intern_cosmos_studio_workbench.png',
    thumbnailAlt: 'Cosmos Studio V2 제어신호·프리셋·비교 워크벤치 화면',
    miniPipeline: ['프리셋·GPU 확인', 'SQLite 대기열', 'Supervisor 실행', 'CPU Latent 복구', '스튜디오 연동'],
    cardMetrics: [
      { label: '단위·통합 테스트', value: '84개 통과' },
      { label: '로컬 큐 작업', value: '124건 (완료 91)' },
      { label: '파라미터 가이드', value: '58개 문서화' },
    ],
    problem:
      '초기 CLI 기반 변환 작업은 58개 파라미터 조합이 실행마다 달라져 재현이 어려웠고, 터미널·SSH 세션 종료 시 30분 이상 걸리던 작업이 중단됐습니다. 또한 RTX 5090 2장으로도 샘플링 35/35 완료 직후 디코딩 단계에서 VRAM OOM이 반복 발생했습니다.',
    solution: [
      '웹 서버·SQLite 순차 대기열 워커·실행 감독(supervisor)을 분리해 브라우저나 SSH가 끊겨도 변환이 이어지고, 등록 시점의 입력·설정을 스냅샷으로 고정하며 GPU 점유를 사전 확인(예/아니오)하도록 구현했습니다.',
      '인코딩·샘플링·디코딩 구간을 나눠 메모리를 실측하고, 중간 잠재값(latents)을 CPU 메모리에 저장한 뒤 디코딩만 재시도하는 복구 훅(cosmos3_hooks·latents·retry_decode)을 추가해 93프레임 3개 날씨 결과를 완주했습니다.',
      '8주차에는 동료의 시나리오 스튜디오 녹화 갤러리와 연동해 카메라별 변환 설정을 불러오고 원본과 변환 결과를 동일 시각(frame)에서 비교하는 UI(recording.js·studio_mount.py)를 통합했습니다.',
    ],
    metrics: [
      { label: '자동화 테스트', value: '84개 통과', note: '대기열·설정 고정·API 상태 전이 검증 (전체 GPU 추론과는 별개)' },
      { label: '로컬 큐 누적 작업', value: '124건 등록', note: '11/3~26 기준 완료 91 · 실패 17 · 취소 16' },
      { label: '제어 파라미터 가이드', value: '58개 정리', note: '가중치·시드·스텝·가이던스 등 팀 공유 문서화' },
      { label: '팀 통합 발표 시연', value: '146프레임 정합', note: '12/2 예시 1건: 4방향 녹화↔Cosmos↔MCAP, 시그널 검사 8종 통과' },
    ],
    pipeline: [
      {
        step: '01',
        title: '입력 · 프리셋 스냅샷 고정',
        detail: '영상 선택과 58종 파라미터 프리셋을 등록 시점 스냅샷으로 저장해 대기 중 변경 혼선 차단',
      },
      {
        step: '02',
        title: 'GPU 점유 사전 확인',
        detail: '실행 전 GPU 사용량을 점검해 충돌을 방지하고 일시정지·재개·취소 상태를 제어',
      },
      {
        step: '03',
        title: 'SQLite 순차 대기열 · Supervisor',
        detail: '웹 서버와 실행 프로세스를 분리해 원격 연결이 끊겨도 실제 분할 구간 수 기준으로 진행률 추적',
      },
      {
        step: '04',
        title: 'CPU Latent 저장 · 디코딩 재시도',
        detail: '샘플링 직후 중간 잠재값을 CPU로 내려 VRAM OOM 발생 시 앞단 재실행 없이 디코딩만 재개',
      },
      {
        step: '05',
        title: '시나리오 스튜디오 연동 비교',
        detail: '녹화 갤러리 카메라와 Cosmos 설정을 연결해 원본과 변환 결과를 같은 시각에 동기화 재생',
      },
    ],
    glossary: [
      {
        term: 'OOM (VRAM 부족)',
        description:
          'GPU 메모리가 가득 차 프로세스가 강제 종료되는 현상입니다. 샘플링 완료 직후 고해상도 디코딩 단계에서 특히 빈번했습니다.',
      },
      {
        term: 'Latent 오프로드',
        description:
          '디퓨전 모델이 생성한 압축 잠재 텐서를 GPU에서 CPU 메모리/디스크로 잠시 내려두어 디코딩용 VRAM 여유를 확보하는 기법입니다.',
      },
      {
        term: 'Supervisor 프로세스 분리',
        description:
          '웹 UI 서버가 재시작되거나 SSH 터미널이 끊겨도 모델 추론 작업 자체는 백그라운드에서 계속 동작하도록 프로세스를 나눈 구조입니다.',
      },
      {
        term: 'SOTIF MCAP',
        description:
          '자율주행 안전(SOTIF) 검증을 위해 영상 프레임과 차량 시그널을 타임스탬프로 맞춰 저장하는 실차 로거 호환 포맷입니다.',
      },
    ],
    interactiveType: 'cosmos-studio',
    videos: [
      {
        src: './assets/videos/sim2real_town05_053_sunny.mp4',
        title: 'Cosmos Studio 프리셋 대표 출력 ① — Town05 053 맑은 낮 좌회전 (93프레임)',
        caption: '워크벤치 화면의 053 교차로 실험을 프리셋 스냅샷(Seed 1024 · CFG 4.0 · DepthLanes/점등색 Seg/Vis)으로 재현한 대표 결과입니다.',
      },
      {
        src: './assets/videos/sim2real_showcase_reel.mp4',
        title: 'Cosmos Studio 프리셋 대표 출력 ② — 대표작 5편 종합 릴 (Town12 4날씨 · Town05 053)',
        caption: '대기열 큐와 프리셋 저장 구조에서 씨드·스텝·제어 가중치·재질 강도를 고정해 일관되게 생성한 대표작 모음입니다.',
      },
    ],
    images: [
      {
        src: './assets/images/intern_cosmos_studio_workbench.png',
        title: 'Cosmos Studio V2 워크벤치 메인 화면',
        caption: '입력 폴더·제어신호 가중치·프롬프트 프리셋 저장과 결과 미리보기를 한 화면에 통합했습니다.',
      },
      {
        src: './assets/images/intern_cosmos_studio_jobs.png',
        title: 'Cosmos Studio 작업 대기열 · 실행 로그 콘솔',
        caption: '분할 구간 기준 진행률, 일시정지/재개/취소 및 GPU 점유 확인을 지원합니다.',
      },
      {
        src: './assets/images/intern_cosmos_control_editor.png',
        title: '제어신호 인라인 가중치 편집 화면',
        caption: 'Edge·Depth·Seg 등 채널별 스케줄과 시작/종료 비율을 실험 조건별로 저장합니다.',
      },
    ],
    techStack: ['Python', 'FastAPI 계열 웹 서버', 'SQLite 대기열', 'Vanilla JS / CSS', 'PyTorch (CUDA)', 'Linux GPU (RTX 5090×2)'],
    roleBoundary:
      '문장→시나리오 생성·CARLA 녹화·시그널 정합성 검사 엔진(8종)은 동료가 구현했습니다. 본인은 Cosmos Studio V1~V3 전담, OOM 디코딩 재시도 훅, 시나리오 스튜디오 비교 연동 화면과 테스트(84개)를 담당했습니다.',
    caveat:
      '단위·통합 테스트 84개 통과는 큐·설정·상태 관리 로직에 대한 검증이며, 모든 모델·GPU 조합의 실제 추론 성공을 의미하지는 않습니다. 코드 반출 시 사설 주소·회사 로고·동료 코드는 제외했습니다.',
  },
  {
    id: 'carla-openusd',
    order: 3,
    category: 'sim2real',
    categoryLabel: '자율주행 · Sim2Real',
    badgeText: '101편 배치 · OpenUSD · 시그널 대조',
    title: 'CARLA 101편 시나리오 배치 녹화 & OpenUSD 시야 분석',
    subtitle:
      'OpenUSD 사거리 사각지대 분석, 실차 vs CARLA 시그널 의미 대조(133 vs 750), 101편 주행 시나리오 배치 녹화 및 실행 보정·QC를 수행했습니다.',
    period: '2026.10 ~ 11 (8주 인턴 1~4주차)',
    organization: '주식회사 파트리지시스템즈 AI팀',
    roleSummary: 'OpenUSD 3D 시야 분석 · 실차–CARLA 시그널 매핑 · 101편 배치 녹화 및 QC 검증',
    thumbnail: './assets/images/intern_openusd_intersection.png',
    thumbnailAlt: 'OpenUSD 사거리 건물 사각지대 3시점 시각화',
    miniPipeline: ['OpenUSD 3시점', '실차 시그널 대조', '10→91편 배치', '실행 조건 보정', '녹화 QC 101/101'],
    cardMetrics: [
      { label: '전방 주행 녹화', value: '101편 · 2,045.7초' },
      { label: '녹화 QC 통과', value: '101 / 101' },
      { label: '시그널 대응 후보', value: '26개 → 14개 시험' },
    ],
    problem:
      '단일 시험 영상 몇 편만으로는 날씨·교통 상황 다양성이 부족했고, 시나리오마다 차량 속도·보행자 스폰·제동 트리거 오류로 녹화가 중단되거나 정지 거리가 맞지 않는 문제가 있었습니다. 또한 CARLA 출력 시그널을 실차 로거로 바로 연결할 때 단위·좌표축 불일치가 발생했습니다.',
    solution: [
      '1~2주차에는 OpenUSD로 사거리 건물 사각지대(전체·자동차·오토바이 3시점)를 시각화하고 esmini로 OpenSCENARIO를 실행했으며, 굴착기 USD 에셋 제작 및 톨게이트·도로공사·차선변경(3유형×3날씨) 장면을 구성했습니다.',
      'CARLA Town10HD JSON 시그널 133개 경로와 실차 기록 750개 경로를 대조해 26개 후보를 추리고, 경량화보다 단위·축·센서 의미 일치를 우선으로 14개 우선 시험 항목과 4개 정의 확인 필요 항목(조향 입력↔실측 핸들 각도 등)을 분류했습니다.',
      '4주차에는 동료의 시나리오 규약·녹화 코드를 기반으로 10편 시험 후 91편을 배치 확장해 총 101편(1280×720, 10fps, 총 2,045.7초)을 녹화하고, 저속 명령·스폰 좌표·제동 트리거(077번 16m→20m) 등 보정 근거를 adjustments.json에 기록했습니다.',
    ],
    metrics: [
      { label: '배치 녹화 총량', value: '101편 (2,045.7초)', note: '1280×720 · 10fps · 편당 약 14.9~30초 (10편 시험→91편 확장)' },
      { label: '녹화 QC 통과율', value: '101 / 101', note: '프레임 수·이동·객체 관측 검사 (시나리오 의미 합격과는 구분)' },
      { label: '시그널 경로 대조', value: '133 vs 750 → 26후보', note: '우선 시험 14개 · 정의/보정 확인 필요 4개 분리' },
      { label: '날씨 대조 시나리오', value: '9편 + 비교 3편', note: '전방 차선변경 3유형 × 맑음·비·밤' },
    ],
    pipeline: [
      {
        step: '01',
        title: 'OpenUSD 사각지대 · 장면 구성',
        detail: '코너 건물 시야 가림을 3시점(전체·차량·오토바이)으로 시각화하고 굴착기 등 USD 소품 제작',
      },
      {
        step: '02',
        title: 'CARLA vs 실차 시그널 매핑',
        detail: '133개 CARLA 필드와 750개 실차 필드를 대조해 단순 이름 매칭 대신 단위·좌표축 의미 일치 검토',
      },
      {
        step: '03',
        title: '10편 파일럿 → 91편 배치 확장',
        detail: 'CARLA 0.9.15 / ScenarioRunner 0.9.16 기반 batch.py로 총 101편(2,045.7초) 자동 녹화 실행',
      },
      {
        step: '04',
        title: '시나리오별 실행 보정 기록',
        detail: '010·059·073 저속 명령, 011~093 스폰 좌표, 077 제동 트리거 16→20m 수정 및 adjustments.json 기록',
      },
      {
        step: '05',
        title: '녹화 QC 101/101 검증',
        detail: '프레임 결손·차량 정지·객체 미관측 여부를 finalize.py QC로 점검해 101편 전량 통과 확인',
      },
    ],
    glossary: [
      {
        term: 'CARLA / ScenarioRunner',
        description:
          '오픈소스 자율주행 시뮬레이터(CARLA)와 OpenSCENARIO(.xosc) 규약에 따라 교통 이벤트를 재현하는 실행 엔진입니다.',
      },
      {
        term: 'OpenUSD / OpenSCENARIO',
        description:
          '3D 도로·건물·소품 에셋을 기술하는 표준 포맷(OpenUSD)과 주행 사건·트리거를 기술하는 표준(OpenSCENARIO)입니다.',
      },
      {
        term: '녹화 QC (101/101)',
        description:
          '출력 영상의 프레임 수·차량 실제 이동·주요 객체 관측 여부를 확인하는 기술 품질 검사입니다. 교통 법규·시나리오 의도 평가와는 별개입니다.',
      },
      {
        term: '시그널 단위·축 정합성',
        description:
          '시뮬레이터의 조향 입력 비율(-1~1)과 실차 핸들 각도(deg), 좌표계 방향이 다르므로 단순 필드 연결 전 보정 기준을 맞추는 작업입니다.',
      },
    ],
    interactiveType: 'carla-openusd',
    videos: [
      {
        src: './assets/videos/openusd_intersection_3views.mp4',
        title: 'OpenUSD 사거리 건물 사각지대 3시점(전체·차량·오토바이) 충돌 분석',
        caption: '코너 건물에 의해 상대 차량이 가려지는 시점과 충돌 진입 구간을 시각화했습니다.',
      },
      {
        src: './assets/videos/carla_cutin_weather.mp4',
        title: '전방 차선변경·끼어들기 시나리오 3날씨(맑음·비·밤) 비교',
        caption: '동일 주행 궤적에서 시간대·기상 변화에 따른 센서 시야 차이를 검증했습니다.',
      },
    ],
    images: [
      {
        src: './assets/images/intern_openusd_intersection.png',
        title: 'OpenUSD 3시점 시야 가림 분석 프리뷰',
        caption: '사거리 코너 가림 조건을 전체·자차·이륜차 시점으로 동시에 확인했습니다.',
      },
      {
        src: './assets/images/intern_tollgate_weather.jpg',
        title: '톨게이트 하이패스 점검 · 공사 합류 시나리오 3날씨 비교',
        caption: '라바콘·점검 표시·차단봉 환경에서의 감속 및 합류 주행을 구성했습니다.',
      },
      {
        src: './assets/images/intern_construction_env.jpg',
        title: '도로 굴착 공사 구간 OpenUSD 환경 배치',
        caption: '직접 제작한 굴착기 에셋과 좌측 합류·복귀 경로를 결합한 장면입니다.',
      },
      {
        src: './assets/images/intern_excavator_detail.jpg',
        title: '직접 제작한 굴착기 3D OpenUSD 에셋 디테일',
        caption: '시나리오 내 정적 공사 장애물 표현을 위해 USD 계층으로 제작했습니다.',
      },
    ],
    techStack: ['CARLA 0.9.15', 'ScenarioRunner 0.9.16', 'OpenUSD (.usda)', 'OpenSCENARIO / esmini', 'Python · JSON'],
    roleBoundary:
      '시나리오 규약·spec·기본 녹화 코드는 동료가 제작했습니다. 본인은 OpenUSD 사각지대·에셋 제작, 실차–CARLA 시그널 필드 매핑, 10→91편 배치 실행·보정(adjustments.json)·QC 점검을 수행했습니다.',
    caveat:
      '녹화 QC 101/101 통과는 프레임 수·이동·객체 관측 등 촬영 건전성 기준이며, 시나리오 의미 합격 여부와는 별개입니다. 조향 각도 등 정의 확인이 필요한 4개 시그널은 별도 보정 과제로 분류했습니다.',
  },
  {
    id: 'kdic-rag-chatbot',
    order: 4,
    category: 'rag',
    categoryLabel: 'RAG · AI 도구',
    badgeText: '팀 종합 프로젝트 · RAG 챗봇 본체',
    title: '예금보험공사(KDIC) 업무 지원 RAG 챗봇',
    subtitle:
      '예금보험공사 6개 핵심 업무 공개자료를 기반으로 질의 이해(V1.5)·하이브리드 검색(Reranker)·근거 기반 답변(C/D안)을 통합한 업무 지원 AI 챗봇을 팀 공동으로 구축했습니다.',
    period: '2026.06 ~ 09 (멋사 AI 엔지니어 5기 · 11주)',
    organization: '멋쟁이사자처럼 NLP 5기 6조 (유민규 팀장 · 임도균 · 박주영)',
    roleSummary: '팀 공동(질의분석·검색·답변 파이프라인 설계·통합) · 개인 전담(검색 평가기·Gold 검수·운영 관리자 UI/API·문서화)',
    thumbnail: './assets/images/kdic_chatbot_answer.png',
    thumbnailAlt: '예금보험공사 AI 챗봇 근거 기반 답변(Evidence Pack) 화면',
    miniPipeline: ['6개 업무 · 옵션', '질의 이해(V1.5)', 'Hybrid+Reranker', 'C/D 근거 답변', '후속 질문 · 운영'],
    cardMetrics: [
      { label: '지원 업무 범위', value: '6개 업무 · 공개자료' },
      { label: '적용 검색 성능', value: 'Hit@3 80.83%' },
      { label: '답변 구조', value: 'C(근거) · D(교차비교)' },
    ],
    problem:
      '예금자보호제도·착오송금·채무조정 등 금융 민원 문서는 규정이 세분화되어 키워드 검색만으로는 질문 의도에 맞는 조항을 찾기 어려웠고, 단순 LLM 요약은 출처 불명확이나 조건 누락 위험이 있었습니다.',
    solution: [
      '팀 공동으로 질의 이해 후보 V3.1·V2.2·V1.5를 비교해 안전한 검색 이관, LLM 호출량, 응답 지연시간 균형이 우수한 V1.5 질의 이해 파이프라인을 최종 선정했습니다.',
      'Elasticsearch 기반 Hybrid A(BGE-M3 Dense 0.85 + BM25-Nori 0.15, Weighted RRF c=10) + Reranker 조합으로 1차 문서를 추리고, 단일 질의는 근거를 직접 매핑하는 C안(Evidence Pack + Fact Index), 교차 업무 비교는 D안(Answer Skeleton 선구성 후 답변)을 적용했습니다.',
      '사용자 화면에 6개 업무 분류·3종 질의 의도·설명 수준(쉬운 설명/전문가 설명)·실시간 처리 단계 표시·공식 근거 5건 펼치기·후속 질문 추천을 구현하고, 본인이 제작한 검색 평가기·Gold 검수 도구·운영 관리자(반영센터/로그)와 연동했습니다.',
    ],
    metrics: [
      {
        label: '지원 업무 및 FAQ',
        value: '6개 핵심 업무 영역',
        note: '예금자보호제도 · 예금보험금 · 고객 미수령금 · 착오송금 · 채무조정 · 은닉재산',
      },
      {
        label: '적용 검색기 성능 (120문항)',
        value: 'Hit@3 80.83%',
        note: 'Hybrid A + Reranker 로그 기준 (Recall@5 80.42%, nDCG@5 68.00%)',
      },
      {
        label: '질의 이해 선정',
        value: 'V1.5 최종 채택',
        note: 'V3.1 · V2.2 대비 안전한 검색 이관과 LLM 호출량·지연시간 균형 확보',
      },
      {
        label: '답변 생성 아키텍처',
        value: 'C안 기본 · D안 교차비교',
        note: 'C(Evidence Pack+Fact Index) / D(Answer Skeleton 선구성)',
      },
    ],
    pipeline: [
      {
        step: '01',
        title: '6개 업무 · 의도 · 설명 수준 입력',
        detail: '사용자가 업무 분류(6종), 질의 의도(정보/신청·처리/현황), 쉬운·전문가 설명 모드를 선택해 질의 입력',
      },
      {
        step: '02',
        title: 'V1.5 질의 이해 · 단계 표시',
        detail: '핵심 내용 파악 및 모호 질의 안전 이관, 처리 진행률(질의 분석→검색→조건/예외 확인→정리) 실시간 안내',
      },
      {
        step: '03',
        title: 'Hybrid A + Reranker 문서 검색',
        detail: 'BGE-M3 의미 검색(0.85)과 BM25-Nori 형태소 검색(0.15) 결합 후 Reranker로 상위 근거 문단 재정렬',
      },
      {
        step: '04',
        title: 'C/D안 근거 중심 답변 생성',
        detail: '기본 질문은 Evidence Pack(“왜 이렇게 답변했나요?”), 교차 업무 비교는 Answer Skeleton 구조로 응답',
      },
      {
        step: '05',
        title: '공식 출처 · 후속 질문 & 운영 반영',
        detail: '공식 근거·출처 5건과 이어서 많이 묻는 질문 제공, 관리자 반영센터에서 프롬프트·청크를 승인/롤백 관리',
      },
    ],
    glossary: [
      {
        term: '질의 이해 V1.5',
        description:
          'V3.1·V2.2·V1.5 세 후보 비교에서 과도한 LLM 다단계 호출을 피하고 검색 단계로 안전하게 질의를 전달해 채택한 버전입니다.',
      },
      {
        term: 'C안 (Evidence Pack + Fact Index)',
        description:
          '검색된 공식 문단 중 실제 답변 판단과 직결된 핵심 근거만 추려 사용자에게 “왜 이렇게 답변했나요?” 형태로 함께 보여주는 구조입니다.',
      },
      {
        term: 'D안 (Answer Skeleton)',
        description:
          '서로 다른 업무나 제도를 비교해야 하는 복합 질문에서 먼저 답변 뼈대(Skeleton)를 세운 뒤 항목별 근거를 채우는 방식입니다.',
      },
      {
        term: '6개 지원 업무 & 설명 모드',
        description:
          '예금자보호제도·예금보험금·고객 미수령금·착오송금·채무조정·은닉재산 6개 분야와 쉬운 설명/전문가 설명 전환 옵션을 제공합니다.',
      },
    ],
    interactiveType: 'kdic-chatbot',
    videos: [
      {
        src: './assets/videos/kdic_chatbot_demo.mp4',
        title: '예금보험공사 AI 챗봇 대화 · 근거(Evidence Pack) 시연',
        caption: '질문 입력 후 단계별 진행 상태 표시, 근거 기반 답변과 공식 출처 확인 흐름을 시연한 영상입니다.',
      },
      {
        src: './assets/videos/kdic_project2_demo.mp4',
        title: '6조 실전 프로젝트 2 RAG 챗봇 통합 시연 영상',
        caption: '질의 이해, 하이브리드+Reranker 검색, 답변 생성까지 통합 챗봇 파이프라인 동작을 보여줍니다.',
      },
    ],
    images: [
      {
        src: './assets/images/kdic_chatbot_answer.png',
        title: '근거 기반 답변 화면 ("왜 이렇게 답변했나요?" Evidence Pack)',
        caption: '단순 요약에 그치지 않고 답변 판단과 직결된 공식 안내 문단과 추론 연결을 표시합니다.',
      },
      {
        src: './assets/images/kdic_chatbot_progress.png',
        title: '단계별 답변 준비 진행 상태 UI',
        caption: '질문 핵심 파악, 공식 안내 검색, 조건·예외 확인, 답변 정리 단계를 실시간 진행률과 함께 보여줍니다.',
      },
      {
        src: './assets/images/kdic_chatbot_home.png',
        title: '챗봇 첫 화면 · 자주 묻는 질문 TOP 5',
        caption: '예금 보호 한도, 착오송금 반환, 채무조정 등 대표 민원 질문을 첫 화면에서 바로 선택할 수 있습니다.',
      },
      {
        src: './assets/images/kdic_chatbot_followup.png',
        title: '공식 근거·출처 5건 및 이어서 많이 묻는 후속 질문',
        caption: '답변 하단에 공식 출처(5건)와 #채무조정 신청 등 연관 후속 질문 태그를 제공합니다.',
      },
      {
        src: './assets/images/kdic_chatbot_faq.png',
        title: '6개 업무 분류별 자주 묻는 질문 탐색 화면',
        caption: '예금자보호제도·착오송금·채무조정 등 6개 업무 카테고리별로 자주 묻는 질문을 필터링합니다.',
      },
      {
        src: './assets/images/kdic_chatbot_options.png',
        title: '업무 분류 · 질의 의도 · 설명 수준 설정 UI 모음',
        caption: '6개 업무 선택, 3종 질의 의도(정보/신청·처리/현황), 쉬운 설명/전문가 설명 전환 패널입니다.',
      },
    ],
    techStack: ['Python', 'Elasticsearch', 'BGE-M3 Dense', 'BM25 / Nori · Reranker', 'FastAPI · Streamlit', 'AWS EC2'],
    roleBoundary:
      '멋쟁이사자처럼 NLP 5기 6조(유민규 팀장, 임도균, 박주영)가 예금보험공사 공개자료를 바탕으로 제작한 교육용 팀 프로젝트입니다(예금보험공사 공식 서비스 아님). 질의분석(V1.5)·검색·답변(C/D안)·크롤링/청킹은 팀 공동 작업이며, 본인은 검색 평가기·비교 대시보드·Gold 검수 도구·운영 관리자 UI/API·캐시 로그·문서화를 전담했습니다.',
    caveat:
      '표기된 Hit@3 80.83%(Recall@5 80.42%, nDCG@5 68.00%)는 120문항 저장 검색 로그 비교 수치이며 최종 LLM 답변의 정오답률과 다릅니다. 교육·포트폴리오용 프로젝트로 상용 서비스 트래픽 기준 성과가 아닙니다.',
  },
  {
    id: 'kdic-search-eval',
    order: 5,
    category: 'rag',
    categoryLabel: 'RAG · AI 도구',
    badgeText: '검색 평가기 · Gold 검수 · 대시보드',
    title: 'KDIC RAG 챗봇: 검색 성능 평가기 & Gold 데이터셋 검수 도구',
    subtitle:
      '예금보험공사(KDIC) 공개자료 기반 팀 프로젝트에서 8종 검색 방식 비교 대시보드와 128문항 Gold 정답 검수 도구를 구축해 하이브리드+재순위화 조합을 검증했습니다.',
    period: '2026.07 ~ 09 (멋사 AI 엔지니어 5기)',
    organization: '멋쟁이사자처럼 NLP 5기 6조 (교육 팀 프로젝트)',
    roleSummary: '검색 방식별 평가기 · HTML 비교 대시보드 · 128문항 Gold 검수 도구 · 실험 문서화',
    thumbnail: './assets/images/kdic_search_dashboard.jpg',
    thumbnailAlt: 'KDIC RAG 8종 검색 방식 성능 비교 HTML 대시보드',
    miniPipeline: ['Gold 원문 검수', '8종 검색 실행', '대시보드 비교', 'Hybrid+Reranker', 'V1.5·C/D 통합'],
    cardMetrics: [
      { label: 'Hit@3 (120문항)', value: '65.00% → 80.83%' },
      { label: 'nDCG@5', value: '55.37% → 68.00%' },
      { label: 'Gold 검수 규모', value: '128문항 · 427청크' },
    ],
    problem:
      '검색 실험 결과를 엑셀 표로만 비교하면 어떤 방식이 어느 질문 유형에서 강한지 파악하기 어려웠고, 평가용 정답(Gold) 데이터셋도 ID 존재 여부만 확인하면 실제 원문과 맞지 않는 근거가 섞여 있어 검색 지표 자체가 왜곡되는 문제가 있었습니다.',
    solution: [
      '질문·Gold 청크·원문 텍스트·수정 메모를 단일 HTML에서 대조하고 팀원별 수정 JSON의 병합 충돌을 감지하는 Gold 검수 도구(128문항·427청크·6개 업무)를 제작했습니다.',
      'Colab 평가기에서 나온 로그를 업로드하면 BM25, Nori, Dense(BGE-M3), Structured Dense, Sparse, Hybrid, Reranker, Parent–Child 8종의 Hit@K·Recall·nDCG와 다중 청크 실패 문항을 즉시 비교하고 CSV·분석 ZIP으로 내보내는 HTML 대시보드를 만들었습니다.',
      '동일 질문·Gold·K 조건의 120문항 저장 로그 비교를 통해 Hybrid A(BGE-M3 0.85 + BM25-Nori 0.15)에 Reranker를 결합한 구성을 선정해 팀 챗봇(질의분석 V1.5, 답변 C/D안)에 반영했습니다.',
    ],
    metrics: [
      {
        label: 'Hit@3 개선 (120문항)',
        value: '65.00% → 80.83% (+15.83%p)',
        note: 'Hybrid A 기준 대비 +Reranker 적용 (동일 질문·Gold·K 로그 비교)',
      },
      {
        label: 'Recall@5 개선 (120문항)',
        value: '67.19% → 80.42% (+13.22%p)',
        note: '정답 청크 회수율 향상',
      },
      {
        label: 'nDCG@5 개선 (120문항)',
        value: '55.37% → 68.00% (+12.63%p)',
        note: '상위 순위 정렬 품질 향상 (Complete@5는 계산 검증 이슈로 제외)',
      },
      {
        label: 'Gold 정답셋 검수 규모',
        value: '128문항 · 427청크 · 6업무',
        note: '팀원별 JSON 수정안 병합 충돌 체크 포함',
      },
    ],
    pipeline: [
      {
        step: '01',
        title: 'Gold 128문항 · 427청크 검수',
        detail: '단일 HTML에서 질문과 원문을 나란히 대조해 ID만 있고 맥락이 틀린 Gold 오류를 사전 정제',
      },
      {
        step: '02',
        title: '8종 검색 방식 동일 조건 평가',
        detail: 'Elasticsearch 기반 BM25·Nori·BGE-M3 Dense·Hybrid·Reranker·Parent-Child 동일 120문항 실행',
      },
      {
        step: '03',
        title: 'HTML 비교 대시보드 분석',
        detail: '다중 청크 질문 필터, 방식 보관·복원, Gold 검수 경고, 실패 사례 CSV/ZIP 내보내기 지원',
      },
      {
        step: '04',
        title: 'Hybrid A + Reranker 선정',
        detail: 'BGE-M3(0.85)+BM25-Nori(0.15) Weighted RRF(c=10) + Reranker로 Hit@3 80.83% 확인',
      },
      {
        step: '05',
        title: '팀 챗봇 파이프라인 통합',
        detail: '팀 공동 설계인 V1.5 질의분석, C안(기본)·D안(교차비교) 답변 생성과 연결해 시연',
      },
    ],
    glossary: [
      {
        term: 'Gold 데이터셋',
        description:
          '검색기가 올바른 문서를 찾아왔는지 채점하기 위해 질문마다 사람이 지정한 정답 문서·청크 묶음입니다.',
      },
      {
        term: 'Hybrid A & Weighted RRF',
        description:
          '의미 유사도(BGE-M3 Dense, 가중치 0.85)와 한국어 형태소 키워드(BM25-Nori, 0.15)의 순위를 RRF(c=10) 공식으로 합산하는 검색 방식입니다.',
      },
      {
        term: 'Reranker',
        description:
          '1차 검색으로 모은 후보 문단과 질문의 의미를 교차 모델로 다시 정밀 채점해 상위 순위를 재배치하는 모듈입니다.',
      },
      {
        term: '질의분석 V1.5 · C/D안 답변',
        description:
          '팀 공동으로 V3.1·V2.2·V1.5를 비교해 지연시간·안정성이 균형 잡힌 V1.5를 택했고, 답변은 Evidence Pack 기반 C안과 교차업무 비교용 Answer Skeleton D안을 적용했습니다.',
      },
    ],
    interactiveType: 'kdic-search',
    videos: [
      {
        src: './assets/videos/kdic_eval_dashboard.mp4',
        title: '검색 성능 비교 대시보드 인터랙션 시연',
        caption: '검색 방식별 지표 비교, 다중 청크 필터, 질문별 근거 확인 흐름을 확인할 수 있습니다.',
      },
    ],
    images: [
      {
        src: './assets/images/kdic_search_dashboard.jpg',
        title: '8종 검색 방식 성능 비교 HTML 대시보드',
        caption: 'Hit@3·Recall@5·nDCG@5 지표 비교와 실패 문항 필터링을 지원합니다.',
      },
      {
        src: './assets/images/kdic_gold_tool.jpg',
        title: '128문항 · 427청크 Gold 검수 도구',
        caption: '질문·정답 청크·원문을 단일 화면에서 대조하고 팀원 수정 JSON 충돌을 검출합니다.',
      },
    ],
    techStack: ['Python', 'Elasticsearch', 'BGE-M3', 'BM25 / Nori', 'Weighted RRF · Reranker', 'HTML / CSS / JS', 'Colab'],
    roleBoundary:
      '예금보험공사 공식 서비스가 아닌 부트캠프 6조(유민규 팀장, 임도균, 박주영) 교육용 팀 프로젝트입니다. 크롤링·청킹·질의분석·답변 생성은 팀 공동 작업이며, 본인은 검색 평가기·비교 대시보드·Gold 검수 도구·문서화를 맡았습니다.',
    caveat:
      'Hit@3·Recall@5·nDCG@5 변화폭은 120문항 저장 검색 로그 간 차이이며, 도구 사용성이나 최종 LLM 답변 정확도를 뜻하지 않습니다. Complete@5 지표는 계산 검증 이슈로 선정 근거에서 제외했습니다.',
  },
  {
    id: 'kdic-admin-ops',
    order: 6,
    category: 'rag',
    categoryLabel: 'RAG · AI 도구',
    badgeText: '운영 UI/API · 반영센터 · 캐시 로그',
    title: 'KDIC RAG 운영 관리자 UI/API & 반영센터',
    subtitle:
      '파라미터 입력이 여러 화면에 흩어져 설정이 유실되던 문제를 해결하기 위해 편집·보관·검증·반영센터를 분리하고 빈 청크 반영을 사전 차단하는 운영 도구를 구현했습니다.',
    period: '2026.08 ~ 09 (멋사 AI 엔지니어 5기)',
    organization: '멋쟁이사자처럼 NLP 5기 6조 (교육 팀 프로젝트)',
    roleSummary: '관리자 UI/API · 설정 스냅샷 저장/복원 · 수집·청킹 검수 및 빈 청크 차단 · 캐시 비용 분리 로깅',
    thumbnail: './assets/images/kdic_admin_params.jpg',
    thumbnailAlt: 'KDIC RAG 운영 관리자 파라미터 설정 관리 화면',
    miniPipeline: ['허용 파라미터 편집', '이름별 보관', '검색·빈청크 검증', '반영센터 승인/롤백', '실비용 로그'],
    cardMetrics: [
      { label: '운영 배포 단계', value: '편집→보관→검증→반영' },
      { label: '안전 가드', value: '빈 청크 차단 · 롤백' },
      { label: '인프라 연동', value: 'FastAPI · AWS EC2' },
    ],
    problem:
      '파이프라인 수정·검색 평가·챗봇 테스트마다 입력 폼이 흩어져 변경값이 사라지거나 어떤 설정이 운영 중인지 헷갈리는 문제가 발생했습니다. 수집 작업이 완료 표시되어도 파싱 결과가 비어 있는 청크가 운영 색인으로 들어갈 위험과, 캐시 응답이 최초 생성 토큰·시간을 중복 집계하던 문제도 있었습니다.',
    solution: [
      'FastAPI · Streamlit · HTML/CSS/Vanilla JS · AWS EC2 연동으로 편집(파이프라인·빠른 수정) / 보관(파라미터 설정에 이름을 붙여 저장·불러오기) / 검증(검색 평가·챗봇 테스트) / 운영 적용(반영센터: 미리보기·승인·롤백·이력) 4단계를 분리했습니다.',
      '운영 중 소스 코드를 직접 고치지 않고 사전에 허용된 파라미터·프롬프트·청크만 초안에서 검증한 뒤 승인하도록 제한했습니다.',
      '수집·청킹 검수 화면에서 작업 상태, 파싱 원문, 청크 수·메타데이터를 함께 대조하고 빈 청크의 운영 반영을 차단했으며, 캐시 적중 여부와 이번 요청 실제 토큰·응답시간을 최초 생성 비용과 분리해 로깅했습니다.',
    ],
    metrics: [
      { label: '설정 라이프사이클', value: '4단계 분리 구조', note: '편집 → 보관(이름 저장) → 검증 → 반영센터(승인·롤백)' },
      { label: '운영 안전 원칙', value: '소스 무수정 · 빈 청크 차단', note: '완료 표시만으로 반영하지 않고 파싱 원문·청크 수 대조' },
      { label: '캐시 관측 개선', value: '실사용 토큰 분리 기록', note: '캐시 적중 시 최초 생성 비용과 이번 요청 비용·지연 구분' },
    ],
    pipeline: [
      {
        step: '01',
        title: '편집 (허용 설정 범위 제한)',
        detail: '소스 코드 직접 수정 없이 허용된 검색 가중치·프롬프트·청크 수정안만 초안으로 편집',
      },
      {
        step: '02',
        title: '보관 (설정 이름 저장 · 복원)',
        detail: '수정된 파라미터 조합에 이름을 붙여 저장하고 필요 시 이전 실험 설정을 즉시 불러오기',
      },
      {
        step: '03',
        title: '검증 (검색평가 · 빈 청크 차단)',
        detail: '수집 완료 표시와 별개로 파싱 원문·청크 수·메타데이터를 확인해 빈 청크 반영을 사전 차단',
      },
      {
        step: '04',
        title: '반영센터 (미리보기 · 승인 · 롤백)',
        detail: '운영 반영 전 diff 미리보기 및 승인 절차를 거치고 이상 시 이전 이력으로 즉시 롤백',
      },
      {
        step: '05',
        title: '운영 관찰 (캐시 비용 분리 로그)',
        detail: '캐시 적중 여부, 이번 요청 실제 토큰, 기간 집계와 페이지 표시 로그 수를 구분해 모니터링',
      },
    ],
    glossary: [
      {
        term: '반영센터 (Draft → Apply → Rollback)',
        description:
          '실험 중인 초안 설정을 바로 실서비스에 덮어쓰지 않고, 검증·미리보기·승인 이력을 남겨 문제 시 되돌릴 수 있게 한 운영 절차입니다.',
      },
      {
        term: '빈 청크 차단',
        description:
          '웹 크롤링·파싱이 겉보기상 완료되어도 본문 텍스트가 비어 있는 청크가 검색 색인에 반영되지 않도록 막는 검수 게이트입니다.',
      },
      {
        term: '캐시 적중 비용 분리',
        description:
          '동일 질의가 캐시에서 반환될 때 과거 최초 생성 시 소비된 토큰을 이번 요청 비용처럼 잘못 합산하지 않도록 분리 집계하는 로그 기준입니다.',
      },
    ],
    interactiveType: 'kdic-admin',
    videos: [],
    images: [
      {
        src: './assets/images/kdic_admin_params.jpg',
        title: '운영 관리자: 파라미터 설정 관리 (이름별 저장·불러오기)',
        caption: '허용된 파라미터만 스냅샷으로 보관하고 검증 후 반영센터로 전달합니다.',
      },
      {
        src: './assets/images/kdic_admin_ingest.jpg',
        title: '수집·청킹 검수 및 빈 청크 차단 관리 화면',
        caption: '작업 상태뿐 아니라 파싱 원문·청크 메타데이터를 대조해 빈 청크 반영을 막습니다.',
      },
    ],
    techStack: ['FastAPI', 'Streamlit', 'HTML / CSS / Vanilla JS', 'AWS EC2', 'Python', 'JSON / XLSX'],
    roleBoundary:
      '챗봇 통합 서비스 본체·크롤링/청킹 코어 로직은 6조 팀 공동 작업이며, 본인은 운영 관리자 UI/API, 설정 스냅샷/반영센터 흐름, 수집 검수 게이트 및 운영 로그 관측 개선을 담당했습니다.',
    caveat:
      '교육·포트폴리오 목적의 팀 프로젝트로 AWS EC2 환경에서 연동 검증했으며, 현재 외부 상용 트래픽을 받는 예금보험공사 공식 운영 시스템은 아닙니다.',
  },
  {
    id: 'autonomous-control-lab',
    order: 7,
    category: 'control',
    categoryLabel: '차량 제어 · 연구',
    badgeText: '학회 논문 2편 · 졸업논문 · 동아리',
    title: '자율주행 경로 추종 제어 연구 (RLS · NNF · 학회 논문 2편)',
    subtitle:
      'MATLAB/Simulink와 IPG CarMaker 연동 환경에서 모델 기반 RLS 적응 제어(KSAE)와 신경망 피팅 기반 데이터 주도 조향 제어(ICROS·졸업논문)를 연구했습니다.',
    period: '2024.03 ~ 2025.11',
    organization: '한경국립대학교 APC Lab (오광석 교수) · Team Apollo',
    roleSummary: 'KSAE 2025 제1저자 · ICROS 2025 발표/제1저자 · 2025 졸업논문 제1저자(31쪽) · 동아리 부원',
    thumbnail: './assets/images/lab_nnf_carmaker.png',
    thumbnailAlt: 'MATLAB Neural Network Fitting 및 CarMaker S-커브 경로 추종 검증',
    miniPipeline: ['CarMaker S-커브', 'RLS / PI 라벨링', 'Lyapunov / NNF 학습', '실시간 폐루프 연동', '지표 vs 진동 분석'],
    cardMetrics: [
      { label: '국내 학술대회', value: '제1저자 2편 (KSAE·ICROS)' },
      { label: '졸업논문', value: '31쪽 · BMW 5 모델' },
      { label: '핵심 발견', value: 'MSE↓ ≠ 주행 안정성' },
    ],
    problem:
      'PID·MPC 같은 전통 제어기는 파라미터 튜닝이 복잡하고 계산량이 큰 반면, 데이터 주도 신경망 모델은 학습 데이터에 대한 오차(MSE)만 낮추면 실제 차량 동역학과 맞물리는 폐루프 주행에서 조향 진동이 발생할 수 있습니다.',
    solution: [
      'KSAE 2025 추계학술대회(제1저자): 횡방향·요각 오차 동역학 모델 2종에 RLS(재귀 최소 자승법) 실시간 추정과 Lyapunov 직접법 전·후륜 조향을 결합해 Case-1(상대 동위상)과 Case-2(상대 역위상)의 차이를 입증했습니다.',
      'ICROS 2025(발표자·제1저자) & 졸업논문(31쪽, 제1저자): CarMaker PI 제어 주행(BMW 5시리즈, 40km/h, S-커브)에서 수집한 데이터로 Levenberg–Marquardt 기반 NNF 조향 예측 모델을 학습했습니다.',
      '최소 입력(Case 1: 속도·경로, ~36 Epoch)과 확장 입력(Case 2: 요 각속도·횡가속도 추가, ~20 Epoch)을 폐루프 시뮬레이션으로 대조해, 검증 MSE가 두 자릿수 이상 낮았던 Case 2가 오히려 곡선·전이 구간에서 조향 진동을 일으킴을 보였습니다.',
    ],
    metrics: [
      { label: 'KSAE 2025 추계', value: '제1저자 초록(2쪽)', note: 'RLS + Lyapunov 전·후륜 조향 (Case-1 동위상 / Case-2 역위상)' },
      { label: 'ICROS 2025 학회', value: '발표자 · 제1저자', note: '2025.06.25~27 전북대 발표, PI 데이터 기반 NNF 경로 추종' },
      { label: '졸업논문 검증 결과', value: 'Case 1 안정 vs Case 2 진동', note: 'Case 2 검증 MSE 약 2자릿수 이상 낮았으나 폐루프 전이구간 진동 확인' },
      { label: 'Team Apollo 동아리', value: '2024.03 ~ 2025.11', note: '신경망 제어 HIL 종방향 제어 아이디어 제안 · 프레임 가공 참여' },
    ],
    pipeline: [
      {
        step: '01',
        title: 'CarMaker S-커브 주행 구성',
        detail: '직선 100m → R100m 45° 좌/우회전 → 직선 100m 경로에서 40km/h 중형 승용차(BMW 5) 주행',
      },
      {
        step: '02',
        title: '파라미터 추정 / 데이터 라벨링',
        detail: 'RLS로 두 오차 모델 파라미터를 실시간 추정하거나 PI 제어기 주행에서 Vx·ay·yaw rate·조향각 수집',
      },
      {
        step: '03',
        title: '제어기 도출 · NNF 학습',
        detail: 'Lyapunov 직접법 전·후륜 입력 도출 및 Levenberg-Marquardt 다층 퍼셉트론 회귀(Case 1 vs Case 2)',
      },
      {
        step: '04',
        title: 'Simulink – CarMaker 폐루프 검증',
        detail: '학습된 제어기를 실시간 차량 동역학 시뮬레이션 루프에 연결해 조향각 응답 계측',
      },
      {
        step: '05',
        title: '오차 지표 vs 안정성 대조',
        detail: '낮은 학습 오차(MSE)가 폐루프 안정성을 보장하지 않는다는 한계와 진동 억제·종방향 통합 필요성 도출',
      },
    ],
    glossary: [
      {
        term: 'RLS (재귀 최소 자승법)',
        description:
          '주행 중 들어오는 센서 오차로 차량 동역학 모델의 미지 파라미터를 매 스텝 실시간 갱신하는 추정 알고리즘입니다.',
      },
      {
        term: 'Lyapunov 직접법',
        description:
          '시스템 에너지 함수가 시간에 따라 감소하도록 수식을 유도해 안정적인 전·후륜 조향 입력을 도출하는 비선형 제어 이론입니다.',
      },
      {
        term: 'NNF (신경망 피팅)',
        description:
          'MATLAB Neural Network Fitting 기반 지도학습 회귀 모델로, 주행 상태 입력으로부터 전륜 조향각을 예측합니다.',
      },
      {
        term: '폐루프(Closed-loop) · HIL',
        description:
          '오프라인 오차 계산에 그치지 않고, 모델 출력 조향각이 다시 다음 시점 차량 움직임에 피드백되는 실시간 주행 검증 방식과 하드웨어 연동 실험(HIL)입니다.',
      },
    ],
    interactiveType: 'control-lab',
    videos: [],
    images: [
      {
        src: './assets/images/lab_nnf_carmaker.png',
        title: 'ICROS 2025 & 졸업논문: NNF 모델 구조 및 Case 1·2 조향 비교',
        caption: 'Case 2는 검증 MSE가 크게 낮았으나 곡선 전이 구간에서 조향각 진동이 발생했습니다.',
      },
      {
        src: './assets/images/lab_rls_error.png',
        title: 'KSAE 2025: RLS 기반 두 오차 동역학 모델 전·후륜 조향 비교',
        caption: 'Case-1(동위상)과 Case-2(역위상) 적응 조향 입력 특성을 S-커브 주행에서 비교했습니다.',
      },
      {
        src: './assets/images/lab_apollo_hil.png',
        title: 'Team Apollo 자율주행차 동아리 활동 (HIL 제어 아이디어 · 프레임 가공)',
        caption: '적용 환경을 먼저 파악하고 검증된 사실만 기록하는 습관을 다진 활동입니다.',
      },
    ],
    techStack: ['MATLAB / Simulink', 'IPG CarMaker', 'RLS · Lyapunov Control', 'Neural Network Fitting', 'HIL (아이디어 제안)'],
    roleBoundary:
      'APC Lab 3편의 논문(KSAE 2025·ICROS 2025·졸업논문) 모두 제1저자로 실험 구성과 성능 비교를 주도했으며, ICROS 2025는 직접 학회 발표를 수행했습니다. Team Apollo는 부원으로 참여했습니다.',
    caveat:
      '졸업논문 실험은 CarMaker 시뮬레이션 기반이며 실차 검증과 조향 필터링·제약은 적용되지 않았습니다(Case 1/2 정확한 소수점 MSE 수치는 원문 PDF 텍스트 미추출로 약 두 자릿수 이상 차이로만 기재). Team Apollo 기업 연계 과제 세부 내용은 보안상 비공개입니다.',
  },
];

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    period: '2026.10 ~ 2026.12',
    title: 'AI팀 인턴 (자율주행 합성데이터 · Sim2Real R&D)',
    organization: '주식회사 파트리지시스템즈 · 미래내일 일경험 6기',
    kind: '인턴',
    detail:
      'CARLA 101편 녹화·QC(101/101), Cosmos Studio V1~V3 개발(84테스트), OOM Latent 재디코딩, 신호등·차선 정량 검증 수행',
    relatedProjectId: 'sim2real-validation',
  },
  {
    period: '2026.06 ~ 2026.09',
    title: '11주 완성 AI 엔지니어 자연어처리(NLP) 과정 5기 수료',
    organization: '멋쟁이사자처럼 · 6조 KDIC 업무 지원 RAG 챗봇 프로젝트',
    kind: '교육',
    detail:
      'KDIC 6개 업무 RAG 챗봇(V1.5·C/D안), 검색 평가 대시보드(120문항 Hit@3 65.00%→80.83%), 128문항 Gold 검수 도구, 운영 관리자 UI/API 구현',
    relatedProjectId: 'kdic-rag-chatbot',
  },
  {
    period: '2025.03 ~ 2025.11',
    title: 'APC Lab 학부연구생 & 학술대회 논문 2편 · 졸업논문',
    organization: '한경국립대학교 ICT로봇기계공학부 (지도교수 오광석)',
    kind: '연구',
    detail:
      'ICROS 2025 발표(제1저자), KSAE 2025 추계(제1저자), 졸업논문(31쪽 제1저자) — RLS 적응 제어 및 NNF 폐루프 경로 추종 비교',
    relatedProjectId: 'autonomous-control-lab',
  },
  {
    period: '2024.03 ~ 2025.11',
    title: 'Team Apollo 자율주행차 제작 동아리',
    organization: '한경국립대학교 동아리 부원',
    kind: '동아리',
    detail: '신경망 제어 HIL 종방향 제어 실험 아이디어 제안, 차량 프레임 가공 참여 (기업 연계 과제 세부 내용 비공개)',
    relatedProjectId: 'autonomous-control-lab',
  },
  {
    period: '2019.03 ~ 2026.02',
    title: '기계공학 전공 학사 졸업 (군필 2021.06 ~ 2022.12)',
    organization: '한경국립대학교 ICT로봇기계공학부',
    kind: '학력',
    detail: '평점 3.1 / 4.5 · 제어공학, 차량 동역학 및 시뮬레이션 기반 연구 수행',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: '자율주행 시뮬레이션 · 3D / 합성데이터',
    items: [
      'CARLA 0.9.15 / 0.9.16 / 1.0',
      'ScenarioRunner · OpenSCENARIO',
      'OpenUSD (.usda) · esmini',
      'NVIDIA Cosmos 2.5 / 3 / Nano',
      'G-buffer · DepthLanes · WSM 투영',
      'Waymo · nuImages · KITTI',
    ],
  },
  {
    name: '검색 · RAG · LLM 서비스 운영',
    items: [
      'Elasticsearch · BM25 / Nori',
      'BGE-M3 Dense · Weighted RRF',
      'Reranker · Hit@K / Recall / nDCG',
      'FastAPI · Streamlit · AWS EC2',
      'HTML / CSS / Vanilla JS',
      'SQLite 큐 · 운영 반영/롤백',
    ],
  },
  {
    name: '공학 제어 · 개발 · 실행 환경',
    items: [
      'Python · PyTorch(CUDA) · pandas',
      'MATLAB / Simulink · IPG CarMaker',
      'Linux GPU 서버 · FFmpeg · Git',
      'AI 코딩 도구(Claude Code·Codex) 활용 설계·검증',
    ],
  },
];
